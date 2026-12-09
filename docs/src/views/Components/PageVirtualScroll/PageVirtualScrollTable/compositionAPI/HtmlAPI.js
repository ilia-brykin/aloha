export default function HtmlAPI() {
  const codeHtml = `<a-table
  id="virtual_scroll_table"
  :columns="columns"
  :data="data"
  :is-virtual="true"
  :virtual-height="400"
  key-id="id"
  label="1 000 000 rows"
></a-table>`;

  return {
    codeHtml,
  };
}
