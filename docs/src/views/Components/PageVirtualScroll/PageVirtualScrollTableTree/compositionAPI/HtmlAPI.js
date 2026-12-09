export default function HtmlAPI() {
  const codeHtml = `<a-table
  id="virtual_scroll_table_tree"
  :columns="columns"
  :data="data"
  :is-tree="true"
  :is-virtual="true"
  :virtual-height="400"
  key-children="children"
  key-id="id"
  label="10 000 rows (tree)"
></a-table>`;

  return {
    codeHtml,
  };
}
