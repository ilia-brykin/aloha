export default function HtmlAPI() {
  const codeHtml = `<div class="a_columns a_columns_count_12">
  <div
    v-for="position in labelPositions"
    :key="position"
    class="a_column a_column_4 a_columns_count_12_touch"
  >
    <a-datepicker
      v-model="model"
      :label="\`label-position: \${ position }\`"
      :label-position="position"
    ></a-datepicker>
  </div>
</div>
<div>model: {{ model }}</div>`;

  return {
    codeHtml,
  };
}
