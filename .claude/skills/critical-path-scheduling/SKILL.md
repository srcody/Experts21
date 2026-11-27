---
name: critical-path-scheduling
description: "Build and maintain the project timeline from site search to opening: dependencies, critical path, milestones and risk buffers for permits, buildout and hiring. Use for any timing, sequencing or 'when can we open' question."
metadata:
  roster_id: S10
  used_by: [engagement-lead, permitting-specialist, architect-buildout-manager, operations-manager]
---

# Project planning and critical-path scheduling

## Master phases (from `docs/06-permits-licenses.md`)
| Phase | Typical duration | Depends on |
|---|---|---|
| Concept, financing pre-approval | 4–8 wks | — |
| Site search, zoning pre-check, LOI | 4–10 wks | Concept |
| Lease negotiation (permit contingency) | 2–6 wks | LOI |
| Design and permit drawings | 4–8 wks | Signed lease |
| DBPR plan review and building permit | 6–12 wks | Drawings |
| Construction and inspections | 8–16 wks | Permits |
| Equipment lead time (espresso machine 4–12 wks) | parallel | Spec chosen |
| Hiring and training | 4–6 wks before opening | Opening date firm |
| Certificate of Use, BTR/LBT, DBPR license, opening inspection | 2–4 wks | Certificate of occupancy |
| Soft and grand opening | 1–2 wks | License |

Total from lease signing to opening is about **5–9 months**. Target an **October or November opening** and avoid June–August (see `docs/09-risks.md`).

## Method
1. List the tasks, their owners (agent IDs) and their durations (low, base, high).
2. Map the dependencies and find the critical path, usually permits plus construction.
3. Add a 20% buffer on permit and construction tasks.
4. Work backward from the target opening date to the latest lease-signing date.
5. Track the carrying cost: rent paid before revenue. Push for rent commencement to be tied to the certificate of occupancy.

## Output
- A markdown Gantt-style table, or Mermaid `gantt`, with the critical path marked.
- Milestones with go/no-go criteria.
- The top schedule risks.
