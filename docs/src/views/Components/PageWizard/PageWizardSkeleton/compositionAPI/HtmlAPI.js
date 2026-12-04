export default function HtmlAPI() {
  const codeHtml = `<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-wizard :steps="steps" :loading="loading" :skeleton="true">
  <template v-slot:step1>
    <p>Lorem ipsum dolor sit amet.</p>
  </template>
  <template v-slot:step2>
    <p>Consectetur adipiscing elit.</p>
  </template>
</a-wizard>`;

  return {
    codeHtml,
  };
}
