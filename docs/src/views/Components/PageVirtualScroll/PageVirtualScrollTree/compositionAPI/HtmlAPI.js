export default function HtmlAPI() {
  const codeHtml = `<a-tree
  v-model:selected="selected"
  :data="data"
  :is-expand-all="true"
  :is-virtual="true"
  :virtual-height="400"
  aria-label="101 000"
></a-tree>
<div>selected: {{ selected }}</div>`;

  return {
    codeHtml,
  };
}
