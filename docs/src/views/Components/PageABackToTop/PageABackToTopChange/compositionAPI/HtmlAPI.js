export default function HtmlAPI() {
  const codeHtml = `<a-back-to-top
  @change="isVisible = $event"
></a-back-to-top>`;

  return {
    codeHtml,
  };
}
