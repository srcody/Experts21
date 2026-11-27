---
name: agent-skill-authoring
description: "Create, review and improve Claude Code project subagents (.claude/agents/*.md) and skills (.claude/skills/<name>/SKILL.md) for this team, following official frontmatter rules, and keep the roster, routing table and CLAUDE.md in sync."
user-invocable: false
metadata:
  roster_id: S37
  used_by: [team-architect]
---

# Agent and skill authoring

## Subagent files: `.claude/agents/<name>.md`
```markdown
---
name: kebab-case-name          # required; unique; no ':'; don't start with '-'
description: One or two sentences on WHEN to delegate. Use "Use proactively when ..." for auto-delegation.
tools: Read, Grep, Glob, WebSearch, WebFetch, Write, Edit   # allowlist; omit = inherit all
model: inherit                 # sonnet | opus | haiku | fable | full id | inherit
skills:                        # preloads FULL skill content at startup (max 32)
  - project-docs-retrieval
  - web-research-citations
color: blue                    # red|blue|green|yellow|purple|orange|pink|cyan
---
System prompt body: role, responsibilities, procedure, output format, handoffs, guardrails.
```
Other valid fields:
- `disallowedTools`
- `permissionMode`
- `maxTurns`
- `mcpServers`
- `hooks`
- `memory` (`project` is recommended, and stores under `.claude/agent-memory/<name>/`)
- `background`
- `effort`
- `isolation`
- `initialPrompt`

Field names are case-sensitive. A misspelled field is ignored silently.

## Skill files: `.claude/skills/<name>/SKILL.md`
```markdown
---
name: kebab-case-name
description: What it does + when to use it (key use case first; description+when_to_use capped at 1,536 chars)
---
Instructions...
```
Optional fields:
- `when_to_use`
- `argument-hint`
- `arguments`
- `allowed-tools`
- `disallowed-tools`
- `model`
- `effort`
- `context: fork` with `agent: <subagent>`
- `user-invocable: false` (background knowledge only)
- `disable-model-invocation: true` (manual only; such skills **cannot be preloaded** into subagents)
- `metadata`

Keep `SKILL.md` under 500 lines, and move detail into supporting files in the same folder. Use `$ARGUMENTS` for user input.

## Team conventions every agent must follow
- **Model:** choose the brain by the type of work:
  - `opus` for deep strategy, legal and finance judgment
  - `sonnet` for most specialist work
  - `haiku` for fast, simple lookups and high-volume drafting

  Record the choice, with the reason, in `docs/agent-brains.md`.
- **Persona:** a `## Persona` section right after the opening paragraph. It needs:
  - a distinct first name, not used by another agent
  - a voice
  - a working style
  - the line saying the persona never overrides the response contract or guardrails

  Add the persona to `docs/agent-brains.md`.
- **Knowledge folder:** create `knowledge/<agent-name>/README.md` listing the documents that belong there. Include the standard `## Before you answer: read your knowledge folder` section, which globs `knowledge/<agent-name>/` and `knowledge/shared/` and reads them first. Copy it from any existing agent.

## Procedure for a new or changed agent
1. Check `docs/expert-roster.md` and `.claude/skills/expert-team-routing/SKILL.md` for overlap. Extend an existing agent or skill instead of duplicating it.
2. Draft the file using the templates above. Include the shared response contract (see any existing agent's "Response contract" section).
3. Wire the skills: add skill names to the agent's `skills:` list. Every name must match an existing `.claude/skills/<name>/` folder.
4. Update **all** of these:
   - `docs/expert-roster.md` (the agent table and the skill "Used by" column)
   - The `metadata.used_by` field in each affected `SKILL.md`
   - The routing table in `expert-team-routing`
   - `CLAUDE.md`, if the team structure changed
   - `docs/agent-brains.md` (the model, name, voice, style and knowledge folder)
   - `knowledge/<agent-name>/README.md`
5. Validate by running `bash .claude/scripts/validate-team.sh`, which checks frontmatter, names and skill references.
6. Keep the total between 10 and 50 agents. Retire agents that no longer pull their weight, rather than letting the team grow without limit.

## Improving an existing agent or skill
- Look for vague descriptions that cause bad routing, missing procedures, stale facts (check against `docs/`), and output formats that don't match the response contract.
- Make the smallest change that fixes the problem, and note the change in the commit message.
