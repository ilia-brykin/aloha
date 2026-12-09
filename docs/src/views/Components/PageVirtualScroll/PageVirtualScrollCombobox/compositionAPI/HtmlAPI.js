export default function HtmlAPI() {
  const codeHtml = `<a-combobox
  v-model="model"
  :data="data"
  :is-virtual="true"
  :open-on-focus="true"
  :min-length="0"
  label="100 000"
></a-combobox>
<div>model: {{ model }}</div>`;

  return {
    codeHtml,
  };
}
