---
name: buildout-cost-estimation
description: "Estimate buildout and capital costs for a Miami café: construction, MEP, hurricane-code storefront, equipment, FF&E, fees and contingency, with lean, typical and high scenarios. Use for budgets, bids and site comparisons."
metadata:
  roster_id: S11
  used_by: [architect-buildout-manager, equipment-cafe-design-specialist, financial-modeler]
---

# Buildout and capital-cost estimation

## Baselines (from `docs/04-startup-costs.md`, 1,200 sf)
| Item | Lean | Typical | High |
|---|---|---|---|
| Architecture and MEP drawings | $10k | $18k | $30k |
| Buildout | $60k | $120k | $220k |
| Coffee equipment | $25k | $40k | $60k |
| Kitchen and refrigeration | $15k | $25k | $40k |
| Furniture, fixtures and equipment (FF&E) | $15k | $30k | $55k |
| Permits and fees [Verify] | $5k | $12k | $25k |
| Total capital with reserves | ~$268k | ~$472k | ~$780k |

## Cost drivers in Miami
- **Second-generation vs. raw shell space:** second-generation space can halve the buildout cost.
- **Hurricane-zone code:** impact-rated storefront glazing and doors.
- **HVAC tonnage:** heavy cooling load.
- **Plumbing and wastewater:** a grease interceptor (DERM) and floor sinks.
- **Electrical:** service upgrade for the espresso machine, ovens and ice machine.
- **ADA compliance:** restrooms and counter heights.
- **Labor:** local construction labor costs and the inspection backlog.

## Method
1. Use cost per square foot ranges for comparable scopes, then refine with line items.
2. Separate landlord work, tenant work and TI-funded work.
3. Add a contingency: 10–15% for second-generation space, 15–20% for raw shell.
4. Compare at least 3 contractor bids when available, and normalize the scope across them.

## Output
- A line-item budget with low, base and high values.
- The assumptions behind it.
- The TI offset.
- The net tenant cash needed.
- Hand off to `financial-modeling-scenarios`.
