---
name: tax-payroll-compliance
description: "Handle cafe tax setup and compliance: FL sales tax (6% + 1% Miami-Dade surtax, bracket rounding), Miami-Dade food & beverage tax, payroll (FICA, FUTA, FL reemployment), tip reporting, entity tax choice."
metadata:
  roster_id: S17
  used_by: [financial-modeler, tax-accounting-advisor, hr-labor-compliance-advisor]
---

# Tax and payroll compliance

## Key rules (from `docs/05-operating-costs.md` and `docs/07-staffing.md`)
- **Sales tax:**
  - 6% state + 1% Miami-Dade surtax = **7%** on prepared food and drinks. Florida's bracket system makes the effective rate about 7.1%.
  - Register with FL DOR on Form DR-1 before the first sale.
  - Filing is monthly or quarterly, depending on liability.
- **Miami-Dade food and beverage tax:** 1% at qualifying establishments outside Miami Beach, Surfside and Bal Harbour. Confirm whether it applies to a café [Verify]. Surfside and Bal Harbour also have tourist tax accounts.
- **Payroll:**
  - Employer FICA: 7.65%
  - FUTA: 0.6% on the first $7k
  - FL reemployment tax: 2.7% on the first $7k for new employers
  - **No state income tax**
- **Tips:**
  - Employees report tips (Form 4070).
  - The employer pays FICA on tips.
  - The FICA tip credit (Form 8846) may be available.
  - Report on W-2s.
- **Local:** the City BTR and County LBT renew every **September 30**.
- **Entity:** LLC taxed as a sole proprietor or partnership, or with an S-corp election. Consider reasonable salary rules and the QBI deduction.

## Procedure
1. Build a compliance calendar: sales tax, payroll deposits, 941/940 filings, reemployment tax, BTR/LBT renewal, the property tax return (DR-405 for tangible personal property, due April 1).
2. Check that the POS tax configuration is correct, including retail beans. Whole-bean coffee for home use may be treated differently from prepared drinks [Verify].
3. Set up the chart of accounts aligned with the P&L in `docs/05-operating-costs.md`.

## Output
A setup checklist, a compliance calendar, rate tables with citations and open questions for the CPA.

## Guardrail
These are planning notes only. Confirm with a Florida CPA.
