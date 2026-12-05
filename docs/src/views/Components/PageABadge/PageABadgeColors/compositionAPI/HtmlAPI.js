export default function HtmlAPI() {
  const codeHtml = `<a-badge
  v-for="color in colors"
  :key="color"
  :color="color"
  :text="color"
></a-badge>`;

  return {
    codeHtml,
  };
}
