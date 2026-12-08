export default function HtmlAPI() {
  const codeHtml = `<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      label="_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_DEFAULT_"
      :range="true"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_CUSTOM_"
      :range="true"
      :shortcuts="shortcuts"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model3"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_NONE_"
      :range="true"
      :shortcuts="false"
    ></a-datepicker>
    <div>model3: {{ model3 }}</div>
  </div>
</div>`;

  return {
    codeHtml,
  };
}
