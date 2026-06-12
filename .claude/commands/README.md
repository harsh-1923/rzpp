# Commands

Custom slash commands. Each command is a Markdown file; the filename becomes the
command name (`deploy.md` → `/deploy`). The body is the prompt that runs when the
command is invoked.

```markdown
---
description: One-line summary shown in the command list.
argument-hint: [optional args shown after the command name]
allowed-tools: Bash(npm run*), Read   # optional tool allowlist
model: sonnet                          # optional model override
---

The prompt to execute. Reference arguments with $ARGUMENTS, or $1, $2, ... for
positional args. Use !`shell command` to inline command output, and @path to
embed file contents.
```

Example `lint-fix.md`:

```markdown
---
description: Lint the codebase and fix what's auto-fixable.
allowed-tools: Bash(npm run lint*)
---

Run `npm run lint`, then fix every reported issue. Re-run until clean.
```

Invoke with `/lint-fix` in the Claude Code prompt.
