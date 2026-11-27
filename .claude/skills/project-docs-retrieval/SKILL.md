---
name: project-docs-retrieval
description: "Load and cite the project's Miami coffee shop research in docs/ (market, customers, competitors, costs, permits, staffing, marketing, risks, expert roster) and propose updates when facts change. Use at the start of every expert task."
metadata:
  roster_id: S02
  used_by: [engagement-lead, market-research-analyst, customer-insights-researcher, competitive-intelligence-analyst, brand-strategist, site-selection-advisor, business-lease-attorney, permitting-specialist, architect-buildout-manager, equipment-cafe-design-specialist, coffee-program-director, food-pastry-lead, financial-modeler, capital-financing-advisor, tax-accounting-advisor, operations-manager, hr-labor-compliance-advisor, food-safety-qa-specialist, marketing-launch-strategist, social-media-content-lead, community-b2b-partnerships-manager, technology-pos-specialist, risk-insurance-advisor, guest-experience-designer, red-team-reviewer, advisory-orchestrator, team-architect]
---

# Project docs retrieval

## The research base
All research is in `docs/`. Start with `docs/README.md`, which holds the index and the key takeaways.

| File | Topic |
|---|---|
| `docs/01-market.md` | Market size, tourism (about 28.3M visitors in 2025), trends, chain entrants |
| `docs/02-target-customers.md` | Miami-Dade demographics (2.80M people, 70.6% Hispanic, $71,753 median household income), six segments, neighborhood fit |
| `docs/03-competitors.md` | Local roasters, chains, closures, positioning gaps |
| `docs/04-startup-costs.md` | Lean, typical and high budgets (about $268k, $472k and $780k), cheaper formats, financing |
| `docs/05-operating-costs.md` | Sample P&L ($68,250 a month), break-even about 219–247 transactions a day, summer stress test |
| `docs/06-permits-licenses.md` | Ordered permit checklist, 5–9 month timeline |
| `docs/07-staffing.md` | $15 minimum wage, $11.98 tipped wage, roles and pay, employer obligations |
| `docs/08-marketing.md` | Positioning, launch plan, channels, summer countermeasures |
| `docs/09-risks.md` | Ten ranked risks, mitigations, early-warning KPIs |
| `docs/expert-roster.md` | All agents and skills, and who uses what |

## Engagement documents
The real documents of this engagement live in `knowledge/<agent-name>/` (yours) and `knowledge/shared/` (everyone's). Examples are the lease, quotes and survey results. Read them **before** `docs/`, and prefer them when they are more specific or more recent.

## Procedure
1. Read `docs/README.md`, then only the files your task needs. Use Grep for specific figures.
2. Quote figures with their file reference, for example `docs/05-operating-costs.md`, and keep the original label ([Sourced], [Estimate], [Verify]).
3. If your work produces a better or newer figure, do not rewrite the research yourself unless the task asks you to. List it under **Proposed doc updates** with the file, the old value, the new value and the source.
4. Save new working documents, such as models, checklists and drafts, under `docs/work/<topic>-<short-name>.md`. Do not overwrite the numbered research files unless asked.

## Consistency rules
- Use the shared baseline unless the task changes it:
  - 1,200 sf café
  - $8.75 average ticket
  - 260 transactions a day
  - $70/sf/yr total occupancy
  - 30% COGS
  - 35% labor
- State any deviation explicitly.
