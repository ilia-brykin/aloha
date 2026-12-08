export default function HtmlAPI() {
  const codeHtml = `<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
  <a-badge color="danger" :count="5"></a-badge>
  <a-badge color="danger" :count="120"></a-badge>
  <a-badge color="danger" :count="120" :max="999"></a-badge>
  <a-badge color="danger" :count="0" :show-zero="true"></a-badge>
</div>`;

  return {
    codeHtml,
  };
}
