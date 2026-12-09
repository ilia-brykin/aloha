export default function HtmlAPI() {
  const codeHtml = `<a-table
  id="virtual_scroll_table"
  :columns="columns"
  :data="data"
  :is-virtual="true"
  key-id="id"
  label="100 000 rows"
></a-table>`;

  return {
    codeHtml,
  };
}
