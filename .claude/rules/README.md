# Rules

**Single source of truth for this repo's conventions. All rules live here.**

Agents and tools reference these files rather than embedding rules of their own.
Each agent's `.md` holds only its role and operating procedure, and points back to
the relevant rule file(s) here. Edit a rule once, in this directory, and every
agent picks up the change.

## Files

| File                | Defines                                                  |
| ------------------- | ------------------------------------------------------- |
| `repo-structure.md` | Directory layout, where each kind of file goes, naming  |
| `components.md`     | Component directory layout, barrels, utils/types        |
| `testing.md`        | Vitest setup, test location/naming, coverage targets    |
| `accessibility.md`  | WCAG 2.1 AA rules and how a11y is verified              |

## How agents use these

- An agent's `.md` contains its role + procedure and says *"read the relevant rule
  files in `.claude/rules/` before acting."* It does **not** copy the rules.
- The `repo-auditor` agent enforces these rules on file creation, moves, and edits.

When you add a new rule, add it here, then point the relevant agent(s) at the file.
