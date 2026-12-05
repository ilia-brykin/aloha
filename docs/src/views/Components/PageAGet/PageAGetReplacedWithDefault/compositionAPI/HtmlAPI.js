export default function HtmlAPI() {
  const codeHtml = `<a-get
  :data="user"
  key-label="phone"
  default-value="—"
  :replaced-with-default="['', 0]"
></a-get>`;

  return {
    codeHtml,
  };
}
