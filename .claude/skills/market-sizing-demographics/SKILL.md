---
name: market-sizing-demographics
description: "Estimate coffee demand for Miami neighborhoods from Census, tourism and industry data, using top-down and bottom-up sizing. Use when judging whether an area or format has enough customers."
metadata:
  roster_id: S03
  used_by: [market-research-analyst, customer-insights-researcher, site-selection-advisor]
---

# Market sizing and demographic analysis

## Inputs
- **U.S. Census QuickFacts and ACS:** population, income, age, language, by county, city, ZIP or census tract.
- **GMCVB tourism data:** visitors, origin markets, hotel occupancy.
- **Industry data:** IBISWorld Florida coffee and snack shops (about $3.7B, about 2.1% a year), plus national specialty coffee CAGRs. All of these are in `docs/01-market.md`.
- **Daytime population:** office space, coworking, universities (UM, FIU, MDC) and hospitals.

## Method
1. **Top-down:** start with households in a trade area (a 0.5-mile walk radius for a café, or a 1–3 mile drive-time for a drive-thru or kiosk). Multiply by the coffee-away-from-home penetration rate, visits per week and average ticket, then by a capturable share.
2. **Bottom-up:** count foot traffic past the site (see `survey-foot-traffic-studies`), then apply a capture rate (typically 1–4%) and the average ticket.
3. **Reconcile** the two methods and present low, base and high cases. Compare the result with the break-even of about 219–247 transactions a day in `docs/05-operating-costs.md`.
4. **Add a tourism overlay** for Wynwood, Miami Beach, Little Havana and Brickell. Seasonality runs high from November to April and low from June to September.

## Output
A table by neighborhood showing:
- Residents
- Median income
- Daytime workers
- Tourism intensity
- Estimated daily transactions (low, base, high)
- Confidence level

Label every input [Sourced] or [Estimate].

## Pitfalls
- The county median income ($71,753) hides big differences between neighborhoods. Always go down to tract or ZIP level.
- Never use global market CAGRs as local demand.
