export default function HtmlAPI() {
  const codeHtml = `<a-get
  :data="user"
  key-label="name"
></a-get>`;

  return {
    codeHtml,
  };
}
