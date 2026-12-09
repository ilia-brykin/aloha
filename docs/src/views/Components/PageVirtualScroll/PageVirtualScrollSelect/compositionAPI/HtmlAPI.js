export default function HtmlAPI() {
  const codeHtml = `<a-select
  v-model="model"
  :data="data"
  :is-virtual="true"
  :search="true"
  key-id="id"
  key-label="label"
  label="1 000 000"
></a-select>
<div>model: {{ model }}</div>`;

  return {
    codeHtml,
  };
}
