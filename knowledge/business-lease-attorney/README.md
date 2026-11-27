# Knowledge folder: Evelyn, Business & Lease Attorney (`business-lease-attorney`)

The `business-lease-attorney` agent reads this folder **before every answer**. Put documents here that are specific to this engagement and that only this expert needs. Documents several experts need go in [`knowledge/shared/`](../shared/README.md).

## What belongs here
- LOIs, draft leases and lease amendments
- Redlines and landlord counter-proposals
- Roaster, equipment, vendor and catering contracts
- Entity documents (operating agreement, term sheets)
- Notes from licensed counsel

## What does not belong here
- General research. That belongs in `docs/01–09`.
- Passwords, API keys, bank or card numbers, Social Security numbers, or personal IDs.
- Personal financial statements or tax returns, unless the repository is private and you accept the risk. Prefer summaries.

## Conventions
- **Formats:** Markdown, text, CSV or PDF. For PDFs and spreadsheets, add a short `.md` summary next to the file so the agent can find the key facts quickly.
- **File names:** `YYYY-MM-DD-short-description.ext`, for example `2026-12-03-landlord-loi-v2.pdf`.
- **Header:** start Markdown notes with a source line, a date, and the status (draft, final or superseded).
- **Superseded files:** move them to `archive/` rather than deleting them, so the history stays clear.
