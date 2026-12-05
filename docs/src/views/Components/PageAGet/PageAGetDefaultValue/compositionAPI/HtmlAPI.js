export default function HtmlAPI() {
  const codeHtml = `<a-get
  :data="user"
  key-label="email"
  default-value="—"
></a-get>`;

  return {
    codeHtml,
  };
}
