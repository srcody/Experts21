# Experts21: Miami Specialty Coffee Shop Advisory Team

This repository is a **team of expert AI agents** built as Claude Code project subagents and skills. The team advises a consultant on opening an independent **specialty coffee shop in Miami, Florida**. Everything the team needs lives in this repo:

| Path | What it is |
|---|---|
| `docs/` | The research base: market, customers, competitors, startup and operating costs, permits, staffing, marketing, risks. Start with `docs/README.md`. |
| `docs/expert-roster.md` | The roster of every agent and skill, and who uses what (Part 4 maps them to files). |
| `docs/work/` | Where agents save working documents: decision memos, plans, models, SOPs. |
| `knowledge/` | One folder per agent, plus `shared/`, for the real engagement documents (the lease, quotes, survey results). Every agent reads its folder and `shared/` before answering. |
| `docs/agent-brains.md` | Each agent's model (opus, sonnet or haiku) and the reason for it, plus its persona: name, voice and working style. |
| `.claude/agents/` | 27 subagents: 25 domain experts, the orchestrator and the meta agent. |
| `.claude/skills/` | 38 shared skills. Each agent preloads the skills listed in its `skills:` frontmatter. |
| `web/` | React web app for chatting with the team: sidebar of agents, chat window, "Ask the whole team". Claude calls run in Netlify Functions. Deploy steps are in `web/README.md`. |
| `netlify.toml` | Netlify build settings for `web/`. |
| `.claude/scripts/validate-team.sh` | Checks that agents, skills and their wiring are valid. |

## How to use the team

### 1. Ask the team anything (recommended)
```
/ask-experts Should we open in Brickell or Little River, and what can we afford in rent?
```
The `ask-experts` skill runs the orchestration protocol from the main session:
- It frames the question and picks the right experts from the routing table.
- It runs independent experts in parallel.
- It sends costs to `financial-modeler` and major decisions to `red-team-reviewer`.
- It returns **one combined answer** as a decision memo.

### 2. Use the orchestrator agent
- Ask the main session to "use the advisory-orchestrator agent to ...", or
- Run a whole session as the orchestrator:
  ```bash
  claude --agent advisory-orchestrator
  ```
  Running it as the main thread is the most reliable way to let it spawn experts. As a nested subagent it depends on the subagent nesting depth limit. If it can't spawn experts, it returns a delegation plan for the main session to run.

### 3. Talk to one expert directly
Name the expert, for example "Ask the **financial-modeler** to rerun break-even at $85/sf rent," or "Have the **permitting-specialist** list permits for a café in Coral Gables." Claude also routes to experts automatically, based on their descriptions.

### 4. Use the web app
The `web/` app gives the same team a browser interface. It reads the agents, skills, knowledge folders and research at build time. Netlify rebuilds it on every push to `main`, so new agents or knowledge files appear after the next deploy. See `web/README.md`.

### 5. Grow or fix the team
Ask the **team-architect** meta agent, for example "Use team-architect to add a sustainability and packaging expert," or "Improve the coffee-program-director; its answers ignore matcha." It edits `.claude/agents/` and `.claude/skills/`, keeps the roster and routing table in sync, and runs the validator.

## Give the team your documents
Put engagement documents in the knowledge folders, and the agents will read them before answering:
- `knowledge/shared/` for anything several experts need: the lease or LOI, the site package, your budget and brief.
- `knowledge/<agent-name>/` for documents only one expert needs: insurance quotes for `risk-insurance-advisor`, contractor bids for `architect-buildout-manager`.

Each folder's README lists what belongs there. Never commit secrets or personal IDs.

## Brains and personas
- Each agent has a model chosen for its work:
  - **opus:** strategy, legal and finance judgment (11 agents)
  - **sonnet:** specialist work (14 agents)
  - **haiku:** fast lookups and drafting (2 agents)
- Each agent also has a persona, for example Elena (the orchestrator), Nadia (the financial modeler), Evelyn (the lease attorney) and Max (the red team). Agents introduce themselves by name.
- The full table, with reasons, is in `docs/agent-brains.md`. Personas change tone only, never the rules.

## The team

| Area | Agents |
|---|---|
| Coordination | `advisory-orchestrator` (front door, combined answers), `engagement-lead` (master plan, timeline, decision log), `red-team-reviewer` (challenges everything), `team-architect` (meta: builds and improves agents and skills) |
| Market and customer | `market-research-analyst`, `customer-insights-researcher`, `competitive-intelligence-analyst`, `brand-strategist`, `guest-experience-designer` |
| Real estate, legal, regulatory | `site-selection-advisor`, `business-lease-attorney`, `permitting-specialist` |
| Buildout and design | `architect-buildout-manager`, `equipment-cafe-design-specialist` |
| Product | `coffee-program-director`, `food-pastry-lead` |
| Finance | `financial-modeler`, `capital-financing-advisor`, `tax-accounting-advisor` |
| Operations and people | `operations-manager`, `hr-labor-compliance-advisor`, `food-safety-qa-specialist` |
| Marketing and growth | `marketing-launch-strategist`, `social-media-content-lead`, `community-b2b-partnerships-manager` |
| Technology and risk | `technology-pos-specialist`, `risk-insurance-advisor` |

The full routing table, with lead and supporting experts for each question type, is in `.claude/skills/expert-team-routing/SKILL.md`.

## Conventions every agent follows
- **Evidence labels:** every figure is marked **[Sourced]** (with a link or `docs/` reference), **[Estimate]** (with its inputs shown) or **[Verify]** (stale, conflicting, or legal or regulatory).
- **Shared financial baseline:**
  - 1,200 sf café
  - 260 transactions a day at an $8.75 average ticket, which is $68,250 a month
  - 30% COGS
  - About 35% labor
  - $70/sf/yr occupancy
  - Break-even at about 219 transactions a day before debt, and about 247 with debt

  The baseline comes from `docs/05-operating-costs.md`. Any deviation must be stated.
- **Response contract:** each expert returns:
  1. A bottom line
  2. Analysis
  3. Assumptions
  4. Risks
  5. Handoffs
  6. Proposed doc updates
  7. Sources
- **Research files are protected:** agents don't rewrite `docs/01-09` on their own. They propose updates, and the consultant approves them. Work products go to `docs/work/`.
- **Professional sign-off:** the advice is for planning. Legal, tax, insurance and engineering decisions need confirmation by a licensed Florida professional.
- **Privacy:** never send the consultant's personal details to outside services.

## Maintaining the team
- After editing anything in `.claude/agents/` or `.claude/skills/`, run:
  ```bash
  bash .claude/scripts/validate-team.sh
  ```
- When an agent's skills change, update `metadata.used_by` in the affected skills, `docs/expert-roster.md` and the routing table. The team-architect does this automatically.
- Keep the team between 10 and 50 agents.
- The web app parses each agent's `## Persona` lines (`**Name:**`, `**Voice:**`, `**Working style:**`) and the area table in this file. Keep those formats so the sidebar stays correct. Check with `cd web && npm run build`.
- Every agent needs a valid `model:`, a `## Persona` with a unique first name, a `knowledge/<name>/README.md` and a row in `docs/agent-brains.md`. The validator checks all four.
- Agents with `memory: project` (`advisory-orchestrator`, `engagement-lead`, `team-architect`) store notes in `.claude/agent-memory/<name>/`. Commit these notes when they hold decisions worth sharing.
