# Skill client-aloha-vue

The base skill for client projects: build and update Vue interfaces with **aloha-vue** components, plugins, translations, icons, HTTP helpers and styles.

## When to use

- A client project uses aloha-vue.
- You add or change pages, forms, tables or other parts of the interface.
- You need to check props, events and CSS variables of the installed version.

## What it covers

- Ready-made components instead of own markup, registered locally.
- Plugins: connect only what is needed, shared defaults via **AComponentsPlugin**.
- Texts and icons: translation keys, **ATranslation**, **loadI18n**, **AIconPlugin**.
- HTTP, notifications and confirmations via **AHttpAPI**, **ANotificationAPI** and **AConfirmAPI**.
- Styles: `a_` classes and `--a_` variables before custom SCSS; accessibility.
- Checks: imports, states, tests and a list of what was not verified.

The full instructions are in the **SKILL.md** on GitHub: [skills/client-aloha-vue/SKILL.md](https://github.com/ilia-brykin/aloha/blob/master/skills/client-aloha-vue/SKILL.md)
