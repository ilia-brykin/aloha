export default function HtmlAPI() {
  const codeHtml = `<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-tabs :data="data" :loading="loading" :skeleton="true"></a-tabs>`;

  return {
    codeHtml,
  };
}
