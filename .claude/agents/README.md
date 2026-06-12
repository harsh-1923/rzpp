# Agents

Subagent definitions for this repo. Each agent is a Markdown file with YAML
frontmatter; the body is the agent's system prompt.

```markdown
---
name: my-agent
description: When this agent should be invoked (used for auto-delegation).
tools: Read, Grep, Glob, Bash   # optional; omit to inherit all tools
model: sonnet                   # optional: sonnet | opus | haiku | inherit
---

System prompt describing the agent's role, focus, and how it should behave.
```

- **name** — kebab-case identifier.
- **description** — when to use it; the orchestrator reads this to delegate.
- **tools** — comma-separated allowlist; omit to inherit the full tool set.
- **model** — optional model override.

Invoke explicitly with the Agent tool (`subagent_type: my-agent`) or let Claude
auto-delegate based on the description.

## Rules live in `.claude/rules/`

Agents do **not** embed repo conventions. The canonical rules are in
`.claude/rules/` — an agent's body should reference the relevant rule file(s) and
read them at runtime, holding only its own role and operating procedure.
