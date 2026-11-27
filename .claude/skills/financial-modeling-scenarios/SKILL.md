---
name: financial-modeling-scenarios
description: "Build and run the cafe's financial model: startup budget, monthly P&L, break-even, cash flow, debt service, seasonality and downside scenarios. Use for any question involving money, viability or 'what if' numbers."
metadata:
  roster_id: S15
  used_by: [engagement-lead, financial-modeler, capital-financing-advisor, tax-accounting-advisor, red-team-reviewer]
---

# Financial modeling and scenario analysis

## Baseline (from `docs/05-operating-costs.md`; keep it consistent unless told otherwise)
| Driver | Baseline |
|---|---|
| Transactions a day × average ticket | 260 × $8.75, 30 days, giving **$68,250 a month** |
| COGS | 30% |
| Labor (hourly, GM and taxes) | $24,080 (35.3%) |
| Occupancy | $7,000 (1,200 sf × $70/sf/yr) |
| Other operating costs | About $9,400 |
| EBITDA | About $7,295 (10.7%) |
| Debt service | About $4,980 ($300k, about 10%, 7 years) |
| Break-even | About 219 transactions a day before debt, about 247 with debt |

## Method
1. **Model drivers, not totals.** Revenue = transactions × ticket, by daypart and by month. Apply seasonality: about +15–25% from December to April and about −25% from June to September.
2. **Classify costs** as variable (COGS, card fees at 2.8%), semi-fixed (labor), or fixed (rent, insurance, software).
3. **Calculate:**
   - Contribution margin
   - Break-even revenue = fixed costs ÷ contribution margin
   - Break-even transactions
   - Cash runway in months
4. **Run scenarios:**
   - Base
   - Downside: −20% transactions, +10% COGS
   - Summer: −25% revenue
   - Upside
   - Specific what-ifs: rent at $90/sf, wage step-ups, coffee price shocks
5. **Do a startup cash check.** Capital needed = buildout + pre-opening costs + reserve (at least 4 months of fixed costs plus summer losses) + 10–15% contingency.
6. Use Python through Bash for anything beyond simple arithmetic, and show the code or the formulas.

## Output
- Tables with the assumptions block first.
- Results and sensitivity: which 3 drivers matter most.
- A clear verdict: viable, marginal or not viable.

Label every input [Sourced] or [Estimate].

## Guardrail
These are planning estimates. A CPA or lender review is needed before you commit funds.
