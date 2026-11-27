---
name: commercial-real-estate-analysis
description: "Analyze Miami retail space: asking rent and NNN, occupancy cost as a percentage of sales, flood zone, zoning, visibility and access. Use to shortlist or score sites and test affordability."
metadata:
  roster_id: S06
  used_by: [site-selection-advisor, financial-modeler]
---

# Commercial real estate analysis

## Benchmarks (from `docs/05-operating-costs.md`)
- **Miami-Dade average asking rent:** about $42.50/sf/yr (Q2 2026) to $50.27/sf/yr (Q3 2026).
- **Prime:** about $68–75/sf/yr or more (Brickell, Miracle Mile).
- **NNN charges:** add about $12–25/sf/yr [Estimate].
- **Rule:** total occupancy cost should be at most 10% of conservative sales. Restaurants average about a 3% net margin.

## Site scorecard (weight in parentheses)
| Factor | Notes |
|---|---|
| Occupancy cost % of base-case sales (25) | At most 8% is excellent; above 12% fails |
| Foot traffic and morning commute exposure (20) | From counts or data |
| Competition within 0.5 mi (10) | From `competitor-benchmarking` |
| Second-generation food space? (10) | Grease trap, plumbing, hood and HVAC already in place |
| Zoning allows café use; parking requirements (10) | Use Miami 21 for the City of Miami; [Verify] with the city |
| FEMA flood zone, ground-floor elevation (10) | Avoid AE/VE zones where possible |
| Visibility, signage, corner, outdoor seating (10) | Sidewalk café potential |
| Landlord terms: TI, free rent, renewal options (5) | From `lease-review-negotiation` |

## Affordability math
- Maximum annual rent = conservative annual sales × 10%.
- Divide by square feet to get the maximum affordable $/sf, including NNN.
- Example: $700k in sales × 10% = $70k a year. On 1,200 sf that is about $58/sf all-in.

## Output
- A ranked shortlist with scores, the affordability math and the key risks for each site.
- [Verify] flags for zoning and flood zone, to be checked on official maps.
