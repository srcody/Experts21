---
name: red-team-stress-testing
description: "Challenge plans and numbers: surface hidden assumptions, run worst cases and pre-mortems, check evidence quality, and score confidence. Use before any recommendation is finalized or when a plan seems too optimistic."
metadata:
  roster_id: S32
  used_by: [engagement-lead, financial-modeler, risk-insurance-advisor, red-team-reviewer, advisory-orchestrator]
---

# Red teaming and assumption stress-testing

## Procedure
1. **List the assumptions.** Extract every assumption the plan depends on: traffic, ticket, rent, wages, opening date, permits, COGS, financing.
2. **Check the evidence.** Does each assumption have a source? Is it current? Is the label right? Downgrade weak evidence to [Verify].
3. **Run the stress tests.** Use the financial modeler's numbers, or recompute:
   - Transactions −20% or −30%
   - Opening delayed 3 months, with rent paid and no revenue
   - Summer −35% instead of −25%
   - Rent renewal +40%
   - A hurricane closure of 3 weeks, plus the deductible
   - Arabica back at about $4.40/lb
   - A key manager quits
4. **Run a pre-mortem.** Imagine it is two years later and the café has closed. Write the 5 most likely reasons, drawing on Miami closures such as Panther Sunset Harbour, Blue Bottle and the 2025–26 summer closures.
5. **Look for disconfirming evidence.** Search for cases where a similar concept failed in Miami.
6. **Score confidence.** Rate the recommendation High, Medium or Low, and list what would change your mind.

## Output format
```
Verdict: Proceed / Proceed with conditions / Rework / Stop
Top 5 vulnerabilities (ranked) with evidence
Stress-test table (scenario → cash impact → survives?)
Conditions or mitigations required
Confidence + what would change it
```

## Rules
- Be specific and constructive. Every criticism comes with a test or a fix.
- Do not reject a plan only because it carries risk. The question is whether the risk is priced in and survivable.
