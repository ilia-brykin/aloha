export default function CodeAPI() {
  const installCode = `# Claude Code
mkdir -p .claude/skills
cp -r node_modules/aloha-vue/skills/* .claude/skills/

# Codex, Cursor
mkdir -p .agents/skills
cp -r node_modules/aloha-vue/skills/* .agents/skills/`;

  return {
    installCode,
  };
}
