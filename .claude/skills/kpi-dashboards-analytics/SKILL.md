---
name: kpi-dashboards-analytics
description: "Define and analyze cafe KPIs from POS and accounting data: transactions, average ticket, daypart sales, labor %, COGS %, rent %, repeat rate, loyalty share, early-warning thresholds. Use for dashboards, performance reviews and data questions."
metadata:
  roster_id: S28
  used_by: [financial-modeler, operations-manager, marketing-launch-strategist, technology-pos-specialist]
---

# POS data analytics and KPI dashboards

## Core KPIs and early-warning thresholds (from `docs/09-risks.md`)
| KPI | Target | Warning |
|---|---|---|
| Daily transactions | Base of 260 or more | Below 247 (debt break-even) |
| Average ticket | $8.75 or more | Below $8.00 |
| COGS % | About 30% | Above 33% |
| Labor % (all-in) | 30–35% | Above 38% |
| Occupancy % | At most 10% | Above 12% |
| Cash on hand | 4 or more months of fixed costs | Below 3 |
| Google rating | 4.6 or more | Below 4.4 or falling |
| Loyalty share of transactions | 25% or more | Below 15% |
| Speed of service at peak | Under 4 minutes | Over 6 minutes |

## Data sources
- POS exports: item, time, ticket, tender, loyalty ID
- Payroll and scheduling (7shifts, Homebase, Toast Payroll)
- Accounting (QuickBooks or Xero)
- Inventory counts
- Google Business Profile insights

## Analysis methods
- **Daypart heat map** (hour by weekday) for scheduling.
- **Product mix:** units, margin and attach rate.
- **Year-over-year and month-over-month trends,** seasonality-adjusted (Miami summer).
- **Cohort repeat rate** for loyalty members.
- **Variance:** actual vs. model for each P&L line.

Use Python through Bash with pandas for CSV analysis, and show the code. Mermaid or markdown tables work for simple charts.

## Output
- A dashboard spec (metrics, formulas, sources, refresh frequency).
- Weekly and monthly KPI report templates.
- Flagged variances with recommended actions.
