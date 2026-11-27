---
name: staffing-scheduling-models
description: "Plan cafe staffing: roles, headcount, daypart coverage, labor hours, labor-% targets (30-35%), wage budgets and POS-driven forecasting. Use for hiring plans, schedules and labor-cost questions."
metadata:
  roster_id: S19
  used_by: [financial-modeler, operations-manager, hr-labor-compliance-advisor]
---

# Staffing and labor scheduling models

## Baseline (from `docs/07-staffing.md` and `docs/05-operating-costs.md`)
- **Hours:** open 7am–6pm, 7 days a week.
- **Team of about 10–14:**
  - 1 general manager ($55–70k)
  - 2 shift leads ($18–22/hr)
  - 6–9 baristas ($15–17/hr plus tips)
  - 1–2 prep staff
- **Labor hours:** about 1,000 hourly labor hours a month. Labor is about 35% of sales including the GM and taxes.

## Coverage template
| Daypart | Weekday staff | Weekend staff |
|---|---|---|
| 6:30–7:00 open | 2 | 2 |
| 7–11am rush | 3–4 | 4–5 |
| 11am–2pm | 2–3 | 4 |
| 2–6pm | 2 | 3 |
| Close | 2 | 2 |

## Method
1. **Forecast demand:** transactions per hour by daypart, using surveys before opening and POS data after.
2. **Set a productivity target:** about 25–35 transactions per barista-hour at peak, adjusted for drink complexity.
3. **Calculate:**
   - Labor hours = forecast transactions ÷ target, with minimum staffing floors.
   - Labor cost = hours × blended wage × (1 + payroll burden of about 12%).
4. **Adjust for seasonality:** trim hours in June–September and add hours for Art Basel and spring break.
5. **Plan staff mix and cross-training:** part-time versus full-time mix, cross-training, and keeping on-call shifts to a minimum.

## Output
- A headcount plan.
- A weekly schedule grid.
- Monthly labor cost and labor % at base and summer volumes.
- Hiring timeline: start 4–6 weeks before opening.
