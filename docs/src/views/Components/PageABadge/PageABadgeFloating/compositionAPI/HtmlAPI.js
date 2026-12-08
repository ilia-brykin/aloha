export default function HtmlAPI() {
  const codeHtml = `<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_4">
  <a-badge
    color="success"
    :count="2"
    placement="top-start"
    text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
  >
    <a-button class="a_btn a_btn_secondary" text="Chat"></a-button>
  </a-badge>
  <a-badge color="danger" :count="3">
    <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
  </a-badge>
</div>`;

  return {
    codeHtml,
  };
}
