export default function HtmlAPI() {
  const codeHtml = `<a-scroll-menu
  container="#scroll_menu_items"
  scroll-container="#scroll_menu_items"
  :items="items"
></a-scroll-menu>`;

  return {
    codeHtml,
  };
}
