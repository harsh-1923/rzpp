---
description: Turn a rough requirement into a repo-aware implementation plan via the feature-planner agent.
argument-hint: [what you want to build]
---

Use the `feature-planner` agent (Agent tool, `subagent_type: feature-planner`) to
produce an implementation plan for the following requirement:

$ARGUMENTS

Pass the requirement to the agent verbatim. Let it clarify interactively, explore
the codebase, and return its structured plan. If `$ARGUMENTS` is empty, ask the
user what they want to plan before delegating.
