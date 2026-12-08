export default function HtmlAPI() {
  const codeHtml = `<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      label="_PAGE_DATEPICKER_LBL_RANGE_DATE_"
      :range="true"
      type="date"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_RANGE_DATETIME_"
      :range="true"
      range-separator="–"
      time-precision="minute"
      type="datetime"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>`;

  return {
    codeHtml,
  };
}
