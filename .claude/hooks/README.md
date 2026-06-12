# Hooks

Shell commands the harness runs automatically at defined points in Claude Code's
lifecycle. Hook **scripts** live here; they are **wired up in `settings.json`**
(the scripts themselves are inert until registered).

## Lifecycle events

| Event              | Fires...                                          |
| ------------------ | ------------------------------------------------- |
| `PreToolUse`       | before a tool runs (can block it)                 |
| `PostToolUse`      | after a tool completes                            |
| `UserPromptSubmit` | when the user submits a prompt                    |
| `Stop`             | when Claude finishes responding                   |
| `SessionStart`     | at the start of a session                         |

## Wiring (in `.claude/settings.json`)

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/format.sh" }
        ]
      }
    ]
  }
}
```

- Use `$CLAUDE_PROJECT_DIR` to reference scripts relative to the repo root.
- Hooks receive JSON on stdin; exit code `2` from a `PreToolUse` hook blocks the tool.
- `matcher` filters which tools trigger the hook (regex over tool names).

Make scripts executable: `chmod +x .claude/hooks/<script>`.
