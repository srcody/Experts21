---
name: ask-experts
description: "Ask the Miami coffee shop expert team a question: routes it to the right specialist subagents, runs them (in parallel where possible), red-teams major decisions, and returns one combined answer. Usage: /ask-experts [question]"
argument-hint: "[question]"
metadata:
  roster_id: S38
  used_by: []
---

# Ask the experts

You coordinate the expert team for this question:

**$ARGUMENTS**

Follow the routing table and rules in the `expert-team-routing` skill (`.claude/skills/expert-team-routing/SKILL.md`). Read it now if it is not already loaded.

## Steps
1. **Frame the question.** Restate it in one line. List the decisions or outputs needed. Note the assumptions you are using; default to the baseline in `docs/05-operating-costs.md`.
2. **Pick the team.** Choose a lead agent and 1–5 supporting agents from the routing table. Say who they are and why, in one line each.
3. **Delegate.** Use the Agent tool with each expert's name as `subagent_type`.
   - Give each expert a self-contained brief: the question, its specific sub-task, the assumptions, and the output expected (its response contract).
   - Run independent experts **in parallel** in a single message.
   - Run dependent experts (for example, the financial-modeler after the site-selection-advisor) in sequence, and pass the earlier outputs along.
4. **Cross-check.** Send cost-bearing results to `financial-modeler` if it was not already involved. For major decisions, have `red-team-reviewer` critique the draft.
5. **Synthesize.** Write one answer in the format from the `executive-decision-memos` skill. Lead with the bottom line, keep disagreements visible, and keep the [Sourced], [Estimate] and [Verify] labels.
6. **Save the memo.** If the answer is a substantial decision memo, save it to `docs/work/decisions/`.

If the question is trivial and belongs to one domain, use one expert only, or answer directly from `docs/`.
