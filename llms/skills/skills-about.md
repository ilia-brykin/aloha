# About skills

Skills are small folders with a **SKILL.md** file. They teach a coding agent (Claude Code, Codex, Cursor and others) how to work with **aloha-vue** in your client project. The agent loads a skill only when the task matches its description.

## Available skills

- **client-aloha-vue**: The base skill for client projects: build and update Vue interfaces with **aloha-vue** components, plugins, translations, icons, HTTP helpers and styles.
- **client-aloha-vue-modal**: The structure for application modal forms and confirmations with **AModalForm**, **AModal** and **AConfirmAPI**. Use it together with **client-aloha-vue**.

## Installation

The skills are part of the npm package. Copy them into the skills folder of your agent:

```bash
# Claude Code
mkdir -p .claude/skills
cp -r node_modules/aloha-vue/skills/* .claude/skills/

# Codex, Cursor
mkdir -p .agents/skills
cp -r node_modules/aloha-vue/skills/* .agents/skills/
```

### Notes

- Claude Code reads `.claude/skills`, Codex and Cursor read `.agents/skills`.
- The skills use `AGENTS.md` and the `llms/` pages of the installed package, so keep the package up to date.
