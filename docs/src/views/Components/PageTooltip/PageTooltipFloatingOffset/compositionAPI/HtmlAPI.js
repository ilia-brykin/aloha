export default function HtmlAPI() {
  const codeHtml = `<a-tooltip
  class="a_btn a_btn_secondary"
  tag="button"
  :floating-offset="30"
>
  <span>:floating-offset="30"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="30"</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_secondary a_ml_3"
  tag="button"
  :floating-offset="0"
>
  <span>:floating-offset="0"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="0"</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_secondary a_ml_3"
  tag="button"
  :floating-offset="{ crossAxis: 30 }"
>
  <span>:floating-offset="{ crossAxis: 30 }"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="{ crossAxis: 30 }"</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_secondary a_ml_3"
  tag="button"
  :floating-offset="{ mainAxis: 16, crossAxis: -30 }"
>
  <span>:floating-offset="{ mainAxis: 16, crossAxis: -30 }"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="{ mainAxis: 16, crossAxis: -30 }"</div>
  </template>
</a-tooltip>`;

  return {
    codeHtml,
  };
}
