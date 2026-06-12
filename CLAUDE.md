# CLAUDE.md

Entry point for Claude Code in this repo. The canonical project guidance lives in
`AGENTS.md`; it is imported below so there is a single source of truth.

@AGENTS.md

## Agentic workflow layout

This repo's agentic configuration lives under `.claude/`:

| Path                | Purpose                                                       |
| ------------------- | ------------------------------------------------------------ |
| `.claude/rules/`    | **Repo conventions — the single source of truth** agents read |
| `.claude/agents/`   | Subagent definitions (`*.md` with frontmatter)               |
| `.claude/skills/`   | Skills — each a directory containing a `SKILL.md`            |
| `.claude/hooks/`    | Hook scripts wired up via `settings.json`                    |
| `.claude/commands/` | Custom slash commands (`*.md`)                               |
| `.claude/settings.json` | Shared, committed Claude Code settings                   |

Each directory has a `README.md` describing its format. See those for details when
adding new agents, skills, hooks, or commands.

## Notes for Claude

- Follow the conventions in `AGENTS.md` (Tailwind v4, TypeScript, npm).
- Prefer the project's npm scripts over ad-hoc commands.
- **Before creating new files or doing multi-file edits/moves, delegate file
  placement to the `repo-auditor` agent** so the structure in `AGENTS.md` stays
  intact. Sub-agents that create files must do the same.
- **After implementing a feature, run the `auditor` agent** to check accessibility
  (WCAG AA) and test coverage (Vitest) before considering it done.
