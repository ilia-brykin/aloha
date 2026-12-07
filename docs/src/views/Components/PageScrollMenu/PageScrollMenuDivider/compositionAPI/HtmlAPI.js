export default function HtmlAPI() {
  const codeHtml = `<div
  id="scroll_menu_divider"
  style="height: 14rem; overflow: auto; position: relative;"
>
  <h4 id="scroll_menu_divider_1">Section 1</h4>
  <p>…</p>
  <h4 id="scroll_menu_divider_2">Section 2</h4>
  <p>…</p>
  <hr>
  <h4 id="scroll_menu_divider_3">Props</h4>
  <p>…</p>
  <h4 id="scroll_menu_divider_4">Events</h4>
  <p>…</p>
</div>
<a-scroll-menu
  container="#scroll_menu_divider"
  scroll-container="#scroll_menu_divider"
  selector="h4"
  selector-divider="hr"
></a-scroll-menu>

<a-scroll-menu
  :items="items"
  container="#scroll_menu_divider"
  scroll-container="#scroll_menu_divider"
  title="items"
></a-scroll-menu>`;

  return {
    codeHtml,
  };
}
