---
name: executive-decision-memos
description: "Synthesize multiple expert inputs into one clear recommendation: decision memo with bottom line, options and trade-offs, numbers, risks, dissent and next steps. Use whenever a final, combined answer is delivered to the consultant."
metadata:
  roster_id: S33
  used_by: [engagement-lead, market-research-analyst, red-team-reviewer, advisory-orchestrator]
---

# Synthesis and executive decision memos

## Memo structure
```
# <Decision / question>
**Bottom line:** 2–3 sentences: the recommendation and why.
**Confidence:** High / Medium / Low

## Key numbers
Table of the 3–7 figures that drive the decision (labeled [Sourced]/[Estimate]/[Verify]).

## Options considered
| Option | Pros | Cons | Cost / impact |

## Recommendation & rationale
## Risks & mitigations (incl. red-team conditions)
## Dissent / open disagreements between experts
## Next steps (owner agent, deadline)
## Sources
```

## Synthesis rules
1. **Lead with the answer.** No throat-clearing.
2. **Reconcile the numbers.** If experts used different assumptions, restate everything on the shared baseline (`docs/05-operating-costs.md`) or show both versions.
3. **Keep real disagreements visible.** Don't average opinions. Explain why the experts differ and which way you lean.
4. **Attribute** the key inputs to the experts who gave them, for example "(financial-modeler)".
5. **Keep it short.** Aim for under about 600 words, unless the consultant asks for depth. Put detail in appendices or `docs/work/`.
6. **Keep the labels.** Carry [Sourced], [Estimate] and [Verify] through from the expert inputs.

## Output
The memo, inline. If the memo is substantial, also save it to `docs/work/decisions/<yyyy-mm-dd>-<slug>.md`.
