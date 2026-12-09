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
<div>model: {{ model }}</div>

<a-select
  v-model="modelGroups"
  :data="dataGroups"
  :is-virtual="true"
  :search="true"
  key-group="group"
  key-id="id"
  key-label="label"
  label="100 000 (key-group)"
></a-select>
<div>model: {{ modelGroups }}</div>`;

  return {
    codeHtml,
  };
}
