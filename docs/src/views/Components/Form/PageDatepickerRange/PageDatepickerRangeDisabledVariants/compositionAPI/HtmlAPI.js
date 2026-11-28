export default function HtmlAPI() {
  const codeHtml = `<a-datepicker-range
  v-model="model"
  :disabled="true"
  label="disabled"
></a-datepicker-range>
<a-datepicker-range
  v-model="model"
  :disabled-from="true"
  class="a_mt_3"
  label="disabled-from"
></a-datepicker-range>
<a-datepicker-range
  v-model="model"
  :disabled-until="true"
  class="a_mt_3"
  label="disabled-until"
></a-datepicker-range>`;

  return {
    codeHtml,
  };
}
