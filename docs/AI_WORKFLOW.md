# RushHour model and context workflow

Use the existing OpenAI subscription first. Claude Pro is optional for this project; there is no reason to buy it solely to complete the foundation. If purchased, sign into Claude Code with the subscription account and check available models. Pro includes Claude Code but shares usage limits with other Claude use; API billing is separate. Do not add API keys or enable extra usage as an automatic fallback. [Claude subscription guidance](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan).

## Choose the smallest adequate model

| Work | OpenAI recommendation | Claude recommendation | Escalation |
| --- | --- | --- | --- |
| File inventories, small copy edits, logs and manifests | GPT-6 Luna, low or medium | Haiku 5.5 | Move to the normal coding model if the task requires behavioral reasoning |
| Components, navigation, saves and ordinary debugging | GPT-6.1 Sol, medium | Sonnet 5.5 | Increase effort for a specific failing behavior |
| Visual inspection and layout feedback | GPT-6.1 Terra, medium | Sonnet 5.5 | Give screenshots and explicit visual criteria |
| 3D loading, lifecycle and cross-layer integration | GPT-6.1 Sol, high | Sonnet 5.5 | Astra or Opus only after a precise reproduction and attempted fix |
| Major architecture decision or difficult unresolved defect | GPT-6 Astra, high | Opus 5.5 | Return to the normal tier after deciding the approach |

OpenAI describes Luna as efficient for scoped work, Sol as a balance of capability and cost, Terra for visual/computer work, and Astra for demanding problems. This supports the tiering, not a guarantee of this app's quality. [Official model selection](https://developers.openai.com/api/docs/guides/model-selection).

Claude's coding guidance similarly recommends Haiku for mechanical work, Sonnet for most coding and Opus for difficult or broad changes. Exact account access is determined by `/model`; the current documentation lists Haiku, Sonnet and Opus 5.5. [Usage guidance](https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code), [model configuration](https://support.claude.com/en/articles/11940350-claude-code-model-configuration).

All recommendations were checked November 16, 2026. They are workflow judgments, not comparative benchmarks. No evidence here establishes that Claude is inherently better at React Native or OpenAI at Three.js. Favor the environment with working device access and the model that already has the relevant context. A second provider is useful for a short review of a hard decision, not a duplicate full implementation of every task.

## Keep each chat small

Start with the task ID, desired result, allowed files and acceptance check. Read `AGENTS.md`, `STATUS.md`, the relevant task and its references. Do not paste all three Word documents, all source assets, all past chats or an entire build log. Use paths, targeted searches and the first relevant error. Keep generated inventories out of ordinary model context; query them with a script.

End by recording the actual result, changed paths, checks, remaining defect and next action. A new model should need the short handoff and relevant files, not the previous conversation. In Claude Code use `/context` to inspect context, `/compact` to continue a long task and `/clear` after a completed task with a saved handoff. These are context tools, not extra quota. [Claude context guidance](https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code).

For repeated mechanical checks, run the scripts instead of asking a premium model to re-evaluate every row. Cap an unsuccessful approach at two evidence-backed attempts before making a focused escalation packet: reproduction, files, expected/actual behavior, first error and attempted fixes. The packet should ask for a diagnosis, not a full rewrite.

## Project skills included

| Skill | Use | Token-saving mechanism |
| --- | --- | --- |
| `rushhour-task` | Start or hand off one implementation task | Reads only current status and relevant task references |
| `rushhour-assets` | Import/change models, animations or credits | Runs inventories/hashes and loads only relevant manifest entries |
| `rushhour-checkpoint` | Finish a chat or daily checkpoint | Uses Git diff and validation scripts instead of re-reading the repository |

The canonical files live in `.agents/skills/`; `tools/sync_skills.py` produces identical `.claude/skills/` copies and detects drift. Codex and Claude document these respective project discovery paths. Restart/reopen the project if a newly added skill has not appeared. [Codex skills](https://learn.chatgpt.com/docs/build-skills), [Claude skills](https://code.claude.com/docs/en/skills).

These workflows reduce repeated context; they cannot guarantee a fixed token saving, change the selected model by themselves, or override app permissions. Existing documentation lookup and skill-authoring tools can help on relevant tasks. Do not install a large collection of generic skills that would increase context without a concrete use.

## Starter task prompt

```text
Work on T01 only in APP. Read AGENTS.md, docs/STATUS.md and the T01 task.
Build and test the smallest genuine 3D iOS scene using the supplied Kenney
assets. Keep the existing project records. Record versions, device evidence,
changed files and failures. Commit the completed checkpoint without AI
attribution. Do not build the production brain or expand the scenario scope.
```

The app does not select the model from this prompt. Choose Sol (high) or Sonnet 5.5 in the respective tool before starting T01.

The daily checkpoint is a thread heartbeat, and this scheduler interface does not expose a separate model selector for it. Its economical-model instruction is guidance, not enforced routing. Use the app's model control for routine checkpoint chats; never report automatic model switching that has not happened.
