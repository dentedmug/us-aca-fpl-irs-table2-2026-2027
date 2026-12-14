/**
 * Reference implementation of the IRS Rev. Proc. 2014-41 iterative convergence
 * method for the circular Self-Employed Health Insurance Deduction (SEHID)
 * and ACA Premium Tax Credit (PTC) calculation.
 *
 * Usage: node rev-proc-2014-41-solver.mjs
 */
import fs from 'node:fs';

const rules = JSON.parse(
  fs.readFileSync(new URL('./aca-2026-2027-rules.json', import.meta.url), 'utf8')
);

function getApplicablePct(yearRules, fplPct) {
  if (fplPct > 400) return null;
  if (fplPct < 100) return yearRules.table2_brackets[0].start_pct;
  for (const b of yearRules.table2_brackets) {
    if (fplPct >= b.min_fpl && fplPct <= b.max_fpl) {
      if (b.max_fpl === b.min_fpl || b.start_pct === b.end_pct) return b.start_pct;
      return b.start_pct + ((fplPct - b.min_fpl) / (b.max_fpl - b.min_fpl)) * (b.end_pct - b.start_pct);
    }
  }
  return yearRules.max_applicable_pct;
}

export function solveRevProc201441({
  year = 2027,
  householdSize = 1,
  region = 'lower48',
  tentativeMagi = 66000,
  annualPremium = 9600,
  annualSlcsp = 10800,
}) {
  const y = rules.years[String(year)];
  const fpl100 = y.hhs_fpl_base[region] + (householdSize - 1) * y.hhs_fpl_increment[region];
  const fpl400 = fpl100 * 4;

  let sehid = annualPremium;
  let ptc = 0;
  let finalMagi = tentativeMagi;
  const trace = [];

  for (let pass = 1; pass <= 20; pass++) {
    finalMagi = Math.max(0, tentativeMagi - sehid);
    const fplPct = (finalMagi / fpl100) * 100;
    const pct = getApplicablePct(y, fplPct);
    const nextPtc =
      finalMagi > fpl400 || pct === null
        ? 0
        : Math.min(annualPremium, Math.max(0, annualSlcsp - finalMagi * pct));
    const nextSehid = Math.max(0, annualPremium - nextPtc);

    trace.push({
      pass,
      sehid: Math.round(nextSehid),
      finalMagi: Math.round(Math.max(0, tentativeMagi - nextSehid)),
      ptc: Math.round(nextPtc),
    });

    if (Math.abs(nextPtc - ptc) < 1 && Math.abs(nextSehid - sehid) < 1) {
      ptc = nextPtc;
      sehid = nextSehid;
      finalMagi = Math.max(0, tentativeMagi - sehid);
      break;
    }
    ptc = nextPtc;
    sehid = nextSehid;
  }

  return { year, fpl400, finalMagi: Math.round(finalMagi), sehid: Math.round(sehid), ptc: Math.round(ptc), trace };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(solveRevProc201441({}), null, 2));
}
