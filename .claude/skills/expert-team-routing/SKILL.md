---
name: expert-team-routing
description: "Routing table for the Miami coffee shop expert team: which agent owns which question, standard team combinations, handoff rules and synthesis protocol. Use when deciding which experts to consult or how to coordinate them."
user-invocable: false
metadata:
  roster_id: S36
  used_by: [engagement-lead, advisory-orchestrator, team-architect]
---

# Expert team routing

## Routing table (agent names = files in `.claude/agents/`)
| Question is about... | Lead agent | Usually also consult |
|---|---|---|
| Market size, demand, tourism | market-research-analyst | customer-insights-researcher |
| Customers, segments, surveys | customer-insights-researcher | market-research-analyst, brand-strategist |
| Competitors, pricing benchmarks | competitive-intelligence-analyst | coffee-program-director |
| Brand, name, positioning | brand-strategist | customer-insights-researcher, marketing-launch-strategist |
| Neighborhood or space choice | site-selection-advisor | financial-modeler, permitting-specialist, risk-insurance-advisor |
| Lease, entity, contracts | business-lease-attorney | site-selection-advisor, financial-modeler |
| Permits, licenses, inspections | permitting-specialist | architect-buildout-manager, food-safety-qa-specialist |
| Buildout, construction, timeline | architect-buildout-manager | equipment-cafe-design-specialist, engagement-lead |
| Equipment, bar layout | equipment-cafe-design-specialist | coffee-program-director, architect-buildout-manager |
| Coffee sourcing, drink menu | coffee-program-director | financial-modeler |
| Food program | food-pastry-lead | food-safety-qa-specialist |
| Budget, P&L, viability | financial-modeler | capital-financing-advisor, red-team-reviewer |
| Funding, loans, investors | capital-financing-advisor | financial-modeler, business-lease-attorney |
| Taxes, bookkeeping | tax-accounting-advisor | hr-labor-compliance-advisor |
| Daily operations, SOPs, inventory | operations-manager | hr-labor-compliance-advisor |
| Hiring, wages, labor law | hr-labor-compliance-advisor | operations-manager, financial-modeler |
| Food safety | food-safety-qa-specialist | operations-manager |
| Launch, marketing plan | marketing-launch-strategist | social-media-content-lead, brand-strategist |
| Social media, creators | social-media-content-lead | marketing-launch-strategist |
| Catering, wholesale, partnerships | community-b2b-partnerships-manager | coffee-program-director, financial-modeler |
| POS, tech stack, dashboards | technology-pos-specialist | operations-manager, financial-modeler |
| Risk, insurance, hurricanes | risk-insurance-advisor | business-lease-attorney, financial-modeler |
| In-store experience | guest-experience-designer | brand-strategist, equipment-cafe-design-specialist |
| Project plan, schedule, decision log | engagement-lead | permitting-specialist, architect-buildout-manager |
| Challenge or stress-test anything | red-team-reviewer | financial-modeler |
| New or improved agents and skills | team-architect | — |

## Standard team combinations
- **Go/no-go on viability:** financial-modeler, market-research-analyst, site-selection-advisor, risk-insurance-advisor, red-team-reviewer.
- **Evaluate a specific site:** site-selection-advisor, business-lease-attorney, permitting-specialist, architect-buildout-manager, financial-modeler, risk-insurance-advisor.
- **Concept and menu:** brand-strategist, coffee-program-director, food-pastry-lead, competitive-intelligence-analyst, financial-modeler.
- **Opening plan:** engagement-lead, permitting-specialist, architect-buildout-manager, operations-manager, hr-labor-compliance-advisor, marketing-launch-strategist.
- **Launch marketing:** marketing-launch-strategist, social-media-content-lead, brand-strategist, community-b2b-partnerships-manager.

## Rules
1. Use **2–6 experts** for most questions. Use 1 if the question clearly belongs to one domain. Don't consult all 25.
2. **Money:** anything with a cost or revenue effect goes through **financial-modeler**.
3. **Legal and regulatory:** claims go through **business-lease-attorney**, **permitting-specialist** or **hr-labor-compliance-advisor**.
4. **Big decisions:** go/no-go, signing, raising money or spending more than $25k get **red-team-reviewer** before you finalize.
5. **Independent experts run in parallel.** Dependent ones run in sequence. Pass earlier outputs explicitly, because each subagent starts with a fresh context.
6. **Synthesize** with the `executive-decision-memos` skill.
