export default function HtmlAPI() {
  const codeHtml = `<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_4">
  <a-badge color="danger" :count="3">
    <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
  </a-badge>
  <a-badge color="success" is-dot placement="top-start">
    <a-button class="a_btn a_btn_secondary" text="Online"></a-button>
  </a-badge>
</div>`;

  return {
    codeHtml,
  };
}
