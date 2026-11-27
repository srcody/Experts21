# How to Talk to Your Experts

You can reach the team in three ways:

| You want... | Use | What happens |
|---|---|---|
| One combined answer from several experts | `/ask-experts <question>`, or ask the **advisory-orchestrator** | The question is routed to 2–6 experts. Independent experts run in parallel, the results are cross-checked and red-teamed, and you get one decision memo |
| A quick answer from one specialist | Name the agent in your prompt | Only that expert runs, using its own preloaded skills |
| Everyone's input on a big question | `/ask-experts` with "the whole team" or "every discipline" in the question | The orchestrator gathers every relevant expert, by functional area |

Agent names are the file names in `.claude/agents/`. The full list is in `CLAUDE.md` and `docs/expert-roster.md`.

---

## 1. Example prompts that make experts work together

Each prompt below covers several domains: money, place, law, operations or marketing. That makes the orchestrator bring in a team and combine their findings into one answer. The expected team for each prompt comes from the routing table in `.claude/skills/expert-team-routing/SKILL.md`.

### Example A: Choose a neighborhood
```
/ask-experts Compare Brickell, Wynwood and Little River for our first cafe. For each, tell me the rent we can actually afford at our baseline sales, how much specialty competition is within half a mile, flood-zone and permitting concerns, and which customer segments we'd be serving. Recommend one and tell me what would change your mind.
```
**Expected team:**
- `site-selection-advisor` (lead)
- `market-research-analyst`
- `competitive-intelligence-analyst`
- `financial-modeler`
- `permitting-specialist`
- `risk-insurance-advisor`
- `red-team-reviewer` (to review the final recommendation)

**You get:** a decision memo with an affordability table, a site scorecard, risks, the recommended neighborhood and the open items to verify.

### Example B: Go/no-go and how much to raise
```
/ask-experts We have about $150k of our own money. Is a 1,200 sf specialty cafe in Miami viable for us, how much total capital do we need including a summer reserve, and how should we structure the rest of the funding? Stress-test it for a slow summer, a 3-month opening delay and a hurricane closure.
```
**Expected team:**
- `financial-modeler` (lead)
- `capital-financing-advisor`
- `risk-insurance-advisor`
- `tax-accounting-advisor`
- `red-team-reviewer`

**You get:** a verdict (proceed, proceed with conditions, rework or stop), a sources-and-uses table, the capital stack, stress-test results and the conditions attached.

### Example C: The opening plan and timeline
```
/ask-experts Assume we sign a lease on a second-generation cafe space in Coral Gables on February 1. Build me the path to opening: permits in the right order, buildout and equipment lead times, when to hire and train, and the pre-opening marketing timeline. Can we open before Art Basel, and what is the critical path?
```
**Expected team:**
- `engagement-lead` (lead)
- `permitting-specialist`
- `architect-buildout-manager`
- `equipment-cafe-design-specialist`
- `hr-labor-compliance-advisor`
- `marketing-launch-strategist`

**You get:** a Gantt-style timeline with the critical path, milestones, the opening date (likely and at risk) and the top schedule risks.

### Example D: Concept, menu and pricing
```
/ask-experts Design our concept: a specialty cafe that also does specialty-grade cortaditos and coladas through a ventanita. Give me the positioning, a costed drink and food menu that hits about 30% COGS, prices benchmarked against Panther and Vice City Bean, the bar and window layout, and how we launch it on social media in English and Spanish.
```
**Expected team:**
- `brand-strategist` (lead)
- `coffee-program-director`
- `food-pastry-lead`
- `competitive-intelligence-analyst`
- `financial-modeler`
- `guest-experience-designer`
- `social-media-content-lead`

**You get:** a positioning statement, a costed menu with prices, a price ladder compared with competitors, layout notes and a launch content plan in EN and ES.

> **Tip:** to force coordination through the orchestrator agent instead of the `/ask-experts` command, start the prompt with "Use the advisory-orchestrator agent to ...". For the most reliable multi-expert runs, start a session with the orchestrator as the main agent:
> ```bash
> claude --agent advisory-orchestrator
> ```
> Then type the question without `/ask-experts`.

---

## 2. How to ask one specific agent

Name the agent explicitly. Use its file name, for example "Use the **financial-modeler** agent to...", or simply "Ask the financial-modeler...".

```
Use the financial-modeler agent to rerun our break-even at $85 per square foot all-in rent and a $9.25 average ticket. Show transactions per day needed before and after debt service.
```

```
Ask the permitting-specialist which permits and licenses we need, in order, for a cafe with a walk-up window and sidewalk seating in the City of Miami.
```

```
Have the hr-labor-compliance-advisor explain whether we should take the $3.02 tip credit or pay everyone at least $15 and pool tips with the kitchen.
```

```
Use the coffee-program-director to compare roasting in-house versus partnering with a local roaster for our first two years.
```

**Tips:**
- One agent is fastest and cheapest. Use it when the question clearly belongs to a single domain.
- Give the agent your assumptions, such as the site, budget or square footage. Each agent starts fresh and only knows what is in `docs/` and your prompt.
- If an agent says part of the question belongs to another expert (its "Handoffs"), either ask that expert next or switch to `/ask-experts`.

---

## 3. How to ask the whole team

For big questions where you want every discipline heard, ask the orchestrator to include each functional area:

```
/ask-experts I want input from the whole team: every area — market, customers, competition, brand, real estate, legal, permits, buildout, equipment, coffee, food, finance, funding, tax, operations, HR, food safety, marketing, social, B2B, technology, risk and guest experience. Question: what are the 10 most important things we must get right in the next 90 days to open a successful specialty cafe in Miami, ranked, with an owner for each? Have the red-team-reviewer challenge the final list.
```

Here is what happens, and what to expect:
- The orchestrator runs experts in parallel batches.
- Each expert gives a short contribution in its response contract format.
- The orchestrator merges them into one ranked list, with owners, dissent and next steps.
- Whole-team runs take longer and use more resources than a focused team of 2–6. Use them for kickoffs, milestone reviews and pre-mortems, not routine questions.

A lighter version is a **"one line from every expert"** round:
```
/ask-experts Quick round-robin: ask every expert for the single biggest risk they see in our current plan, one sentence each, then synthesize the top five.
```

---

## 4. Getting better answers
- **State your facts:**
  - Budget
  - Neighborhood or site address
  - Square footage
  - Opening target
  - Concept (café, ventanita, kiosk)

  Otherwise the team uses the shared baseline in `docs/05-operating-costs.md`.
- **Say what you need back:** a recommendation, a table, a timeline, a checklist or a memo.
- **Ask for a challenge.** Adding "have the red-team-reviewer challenge this" to a prompt gets you a stress test.
- **Find saved memos.** Substantial memos are saved in `docs/work/decisions/`. Refer to them later, for example "update last week's site memo with the new rent quote."
- **Fix agents that miss.** If an agent keeps missing something, use the team-architect:
  ```
  Use the team-architect to improve the site-selection-advisor so it always checks FEMA flood zones first.
  ```
