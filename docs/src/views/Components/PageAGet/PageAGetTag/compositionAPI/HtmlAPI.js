export default function HtmlAPI() {
  const codeHtml = `<a-get
  tag="strong"
  :data="user"
  key-label="name"
></a-get>`;

  return {
    codeHtml,
  };
}
