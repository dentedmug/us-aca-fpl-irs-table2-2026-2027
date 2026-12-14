# US ACA 400% FPL & IRS Form 8962 Table 2 Reference Data (2026–2027)

Machine-readable JSON and CSV datasets for modeling US Affordable Care Act (ACA) Premium Tax Credits under post-2025 statutory rules:

- **2026 & 2027 HHS Federal Poverty Guidelines** (48 contiguous states + DC, Alaska, and Hawaii; household sizes 1–8; 100%, 138%, 250%, and 400% FPL thresholds)
- **IRS Form 8962 Table 2 Applicable Percentages** (`Rev. Proc. 2025-25` for 2026 coverage; `Rev. Proc. 2026-26` for 2027 coverage)
- **2026 Form 8962 Line 28 Repayment Cap Repeal** (100% full repayment of excess APTC vs. historical 2025 safe-harbor caps)
- **Above-the-line MAGI Reduction Limits** (2026 & 2027 IRS HSA, Traditional IRA, and 401(k)/Solo 401(k) contribution ceilings)
- **Reference Solver**: Zero-dependency Node.js script implementing the circular `IRS Rev. Proc. 2014-41` Self-Employed Health Insurance Deduction (SEHID) + ACA PTC convergence loop

Interactive calculators built on these published IRS and HHS parameters:
- **[ACAPlanner.com](https://acaplanner.com/)** — Interactive 2026–2027 ACA 400% FPL Subsidy Cliff Simulator & MAGI Saver
- **[2026 Form 8962 Repayment Calculator](https://acaplanner.com/form-8962-repayment-calculator/)** — Line-by-line Form 1095-A reconciliation under 2026 zero-cap rules
- **[1099 Self-Employed ACA Loop Solver](https://acaplanner.com/self-employed-aca-deduction-calculator/)** — Interactive `Rev. Proc. 2014-41` convergence log

## Quick Reference: 400% FPL Subsidy Cliff (48 Contiguous States + DC)

| Household Size | 2026 Coverage (2025 HHS FPL) | 2027 Coverage (2026 HHS FPL) | YoY Change |
| :---: | :---: | :---: | :---: |
| 1 | $62,600 | $63,840 | +$1,240 |
| 2 | $84,600 | $86,560 | +$1,960 |
| 3 | $106,600 | $109,280 | +$2,680 |
| 4 | $128,600 | $132,000 | +$3,400 |
| 5 | $150,600 | $154,720 | +$4,120 |
| 6 | $172,600 | $177,440 | +$4,840 |

## IRS Form 8962 Table 2 Applicable Percentages

| Income (% of FPL) | 2026 (`Rev. Proc. 2025-25`) | 2027 (`Rev. Proc. 2026-26`) |
| :--- | :---: | :---: |
| Under 133% FPL | 2.10% | 2.15% |
| 133% – 150% FPL | 3.14% – 4.19% | 3.23% – 4.30% |
| 150% – 200% FPL | 4.19% – 6.60% | 4.30% – 6.77% |
| 200% – 250% FPL | 6.60% – 8.44% | 6.77% – 8.66% |
| 250% – 300% FPL | 8.44% – 9.96% | 8.66% – 10.22% |
| 300% – 400% FPL | 9.96% | 10.22% |
| Over 400% FPL | Ineligible ($0 PTC) | Ineligible ($0 PTC) |

## Files

- `aca-2026-2027-rules.json` — Structured IRS & HHS parameters for 2026 and 2027 coverage years.
- `fpl-thresholds-2026-2027.csv` — Flat table of 100%, 138%, 250%, and 400% FPL thresholds across `lower48`, `ak`, and `hi` for household sizes 1–8.
- `rev-proc-2014-41-solver.mjs` — Runnable Node.js reference script (`node rev-proc-2014-41-solver.mjs`) demonstrating iterative SEHID + PTC convergence.
- `LICENSE` — MIT License.

## Official Primary Sources

- [HHS ASPE Federal Poverty Guidelines](https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines)
- [IRS Form 8962 (Premium Tax Credit)](https://www.irs.gov/forms-pubs/about-form-8962)
- [IRS Publication 974 (Premium Tax Credit & Self-Employed Worksheets)](https://www.irs.gov/publications/p974)
- [IRS Revenue Procedure 2014-41](https://www.irs.gov/pub/irs-drop/rp-14-41.pdf)
