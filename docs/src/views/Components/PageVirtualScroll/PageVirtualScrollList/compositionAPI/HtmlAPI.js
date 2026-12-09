export default function HtmlAPI() {
  const codeHtml = `<a-list
  :data="data"
  :is-virtual="true"
  :virtual-height="300"
  key-id="id"
  key-label="label"
  tag="ol"
></a-list>`;

  return {
    codeHtml,
  };
}
