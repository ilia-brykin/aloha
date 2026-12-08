export default function HtmlAPI() {
  const codeHtml = `<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
  <a-badge
    v-for="color in colors"
    :key="color"
    :color="color"
    :text="color"
  ></a-badge>
</div>`;

  return {
    codeHtml,
  };
}
