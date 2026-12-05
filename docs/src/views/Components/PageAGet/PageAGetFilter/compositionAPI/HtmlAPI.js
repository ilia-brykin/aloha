export default function HtmlAPI() {
  const codeHtml = `<a-get
  :data="user"
  key-label="size"
  filter="fileSize"
  :filter-parameters="{ units: 'mb' }"
></a-get>`;

  return {
    codeHtml,
  };
}
