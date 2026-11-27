---
name: web-research-citations
description: "Research current facts on the web, judge source reliability, and label every claim [Sourced], [Estimate] or [Verify]. Use for any fact that could have changed since the docs were written: prices, rents, wages, laws, competitors, news."
metadata:
  roster_id: S01
  used_by: [engagement-lead, market-research-analyst, customer-insights-researcher, competitive-intelligence-analyst, brand-strategist, site-selection-advisor, permitting-specialist, coffee-program-director, capital-financing-advisor, marketing-launch-strategist, risk-insurance-advisor, red-team-reviewer]
---

# Web research with citations

## When to use
Use this skill whenever an answer depends on a fact that is outside `docs/`, or on a figure in `docs/` that may be stale. The research was compiled on 2026-11-27, so check anything time-sensitive.

## Procedure
1. **Check `docs/` first** (see the `project-docs-retrieval` skill). Only search for what is missing or likely stale.
2. **Search narrowly.** Include the place ("Miami", "Miami-Dade", "City of Miami", "Florida") and the year. Run independent searches in parallel.
3. **Rank sources by reliability:**
   1. Primary or government sources: Census, BLS, FL DBPR, FL DOR, flsenate.gov, miami.gov, miamidade.gov, FEMA, SBA.
   2. Established news and trade press: Miami Herald, Miami New Times, Axios Miami, The Real Deal, Commercial Observer, Barista Magazine, Perfect Daily Grind.
   3. Broker reports: Cushman & Wakefield, Colliers, CBRE, Matthews.
   4. Vendor and POS blogs (Toast, Square, joe.coffee). Treat these as directional only.
   5. AI-written, undated or anonymous pages. Use these only if nothing else exists, and flag them.
4. **Triangulate.** When sources disagree, report the range and name each source. Do not average silently.
5. **Record the date** of every figure and when you found it.

## Labeling rules (mandatory)
- `[Sourced]`: stated by a cited source. Give a markdown link.
- `[Estimate]`: your calculation or a planning assumption. Show the inputs.
- `[Verify]`: the sources conflict or are stale, or the fact is legal or regulatory and must be confirmed with the authority.

## Output
End every research answer with a `Sources` list of markdown links. If a source contradicts a figure in `docs/`, say so and recommend an update to that doc.

## Guardrails
- Never invent URLs, quotes or numbers.
- Do not send the user's private details to search engines.
