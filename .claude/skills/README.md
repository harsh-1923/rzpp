# Skills

Reusable, model-invoked capabilities. Each skill is a **directory** containing a
`SKILL.md` file (plus any supporting scripts or reference docs).

```
.claude/skills/
└── my-skill/
    ├── SKILL.md          # required: frontmatter + instructions
    ├── reference.md      # optional: extra docs loaded on demand
    └── scripts/          # optional: helper scripts the skill can run
```

`SKILL.md` frontmatter:

```markdown
---
name: my-skill
description: What the skill does and when to use it. Claude reads this to decide
  whether to invoke the skill, so be specific about triggers.
---

Step-by-step instructions for performing the skill.
```

Keep `SKILL.md` focused; push long reference material into separate files that the
skill points to, so they load only when needed.
