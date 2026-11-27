#!/usr/bin/env bash
# Validates the expert team: agent/skill frontmatter, names, skill wiring and team size.
# Usage: bash .claude/scripts/validate-team.sh
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
python3 - "$ROOT" <<'PY'
import os, re, sys
root = sys.argv[1]
ad, sd = os.path.join(root, ".claude/agents"), os.path.join(root, ".claude/skills")
errors, warns = [], []

def frontmatter(path):
    txt = open(path, encoding="utf-8").read()
    if not txt.startswith("---\n"):
        errors.append(f"{path}: frontmatter must start on line 1"); return {}, txt
    end = txt.find("\n---", 4)
    if end < 0:
        errors.append(f"{path}: unterminated frontmatter"); return {}, txt
    fm, cur = {}, None
    for line in txt[4:end].splitlines():
        if re.match(r"^\s+- ", line) and cur:
            fm.setdefault(cur, []).append(line.strip()[2:].strip())
        elif re.match(r"^[A-Za-z_-]+:", line):
            k, v = line.split(":", 1); cur = k.strip(); v = v.strip()
            fm[cur] = v.strip('"') if v else []
    return fm, txt[end+4:]

skills = {}
for d in sorted(os.listdir(sd)):
    p = os.path.join(sd, d, "SKILL.md")
    if not os.path.isfile(p):
        errors.append(f"skills/{d}: missing SKILL.md"); continue
    fm, body = frontmatter(p)
    if fm.get("name") != d: errors.append(f"skills/{d}: name '{fm.get('name')}' != folder")
    if not fm.get("description"): errors.append(f"skills/{d}: missing description")
    elif len(fm["description"]) > 1536: errors.append(f"skills/{d}: description > 1536 chars")
    if len(body.splitlines()) > 500: warns.append(f"skills/{d}: body > 500 lines")
    skills[d] = fm

agents, used = {}, {s: set() for s in skills}
for f in sorted(os.listdir(ad)):
    if not f.endswith(".md"): continue
    p = os.path.join(ad, f); fm, body = frontmatter(p)
    n = fm.get("name", "")
    if not n: errors.append(f"agents/{f}: missing name"); continue
    if ":" in n or n.startswith("-") or not re.fullmatch(r"[a-z0-9-]+", n):
        errors.append(f"agents/{f}: invalid name '{n}'")
    if n + ".md" != f: warns.append(f"agents/{f}: filename differs from name '{n}'")
    if n in agents: errors.append(f"agents/{f}: duplicate name '{n}'")
    if not fm.get("description"): errors.append(f"agents/{f}: missing description")
    sk = fm.get("skills", [])
    if len(sk) > 32: errors.append(f"agents/{f}: more than 32 preloaded skills")
    for s in sk:
        if s not in skills: errors.append(f"agents/{f}: unknown skill '{s}'")
        else:
            used[s].add(n)
            if skills[s].get("disable-model-invocation") == "true":
                errors.append(f"agents/{f}: skill '{s}' has disable-model-invocation and cannot be preloaded")
    if not body.strip(): errors.append(f"agents/{f}: empty system prompt")
    agents[n] = fm

# metadata.used_by consistency
for s, fm in skills.items():
    txt = open(os.path.join(sd, s, "SKILL.md"), encoding="utf-8").read()
    m = re.search(r"used_by: \[(.*?)\]", txt)
    declared = set(x.strip() for x in m.group(1).split(",") if x.strip()) if m else set()
    if declared != used[s]:
        errors.append(f"skills/{s}: metadata.used_by {sorted(declared)} != actual {sorted(used[s])}")
    if not used[s] and fm.get("user-invocable") == "false":
        warns.append(f"skills/{s}: not preloaded by any agent and not user-invocable")

# routing table references
rt = os.path.join(sd, "expert-team-routing", "SKILL.md")
if os.path.isfile(rt):
    for ref in set(re.findall(r"\b([a-z]+(?:-[a-z0-9]+)+)\b", open(rt).read())):
        if ref.endswith(("-lead","-analyst","-advisor","-specialist","-manager","-director","-researcher","-strategist","-designer","-reviewer","-attorney","-modeler","-architect")) and ref not in agents:
            errors.append(f"expert-team-routing: references unknown agent '{ref}'")

n = len(agents)
if not 10 <= n <= 50: errors.append(f"team size {n} outside 10-50")
for w in warns: print("WARN ", w)
for e in errors: print("ERROR", e)
print(f"{n} agents, {len(skills)} skills, {len(errors)} errors, {len(warns)} warnings")
sys.exit(1 if errors else 0)
PY
