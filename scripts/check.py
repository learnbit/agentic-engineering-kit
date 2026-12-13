"""Check local workflow consistency with Python 3.11+."""
from pathlib import Path
import tomllib

root = Path(__file__).resolve().parents[1]
for path in ("HANDOFF.md", "PROJECT.md", "specs/_template/spec.md",
             "specs/_template/tasks.md", "specs/_template/plan.md",
             "docs/progress/_template.md", "docs/decisions/_template.md"):
    if not (root / path).read_text().strip():
        raise SystemExit(f"Empty file: {path}")
roles = {}
for line in (root / "AGENTS.md").read_text().splitlines():
    if line.startswith("| ") and ("| project_" in line or "| Coordinator " in line):
        _, name, model, effort = map(str.strip, line.strip("|").split("|"))
        if name in roles:
            raise SystemExit(f"Duplicate role: {name}")
        roles[name] = (model, effort)
profiles = {}
for path in sorted((root / ".codex/agents").glob("*.toml")) + [root / ".codex/config.toml"]:
    data = tomllib.loads(path.read_text())
    name = "Coordinator" if path.name == "config.toml" else data["name"]
    if name != "Coordinator" and (name != path.stem or not data["developer_instructions"].strip()):
        raise SystemExit(f"Invalid profile: {path}")
    profiles[name] = (data["model"], data["model_reasoning_effort"])
if roles != profiles or len(roles) < 2:
    raise SystemExit(f"Routing mismatch: {roles.items() ^ profiles.items()}")
print(f"OK: coordinator and {len(roles)-1} profiles match AGENTS.md")
