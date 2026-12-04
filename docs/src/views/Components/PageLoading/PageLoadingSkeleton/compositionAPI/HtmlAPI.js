export default function HtmlAPI() {
  const codeHtml = `<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<div class="a_position_relative">
  <a-loading :is-loading="loading" :skeleton="{ rows: 4, avatar: true }">
    <ul>
      <li>aloha 1</li>
      <li>aloha 2</li>
      <li>aloha 3</li>
    </ul>
  </a-loading>
</div>`;

  return {
    codeHtml,
  };
}
