export default function HtmlAPI() {
  const codeHtml = `<a-scroll-menu
  v-model="activeId"
  container="#scroll_menu_model"
  scroll-container="#scroll_menu_model"
  selector="h4"
></a-scroll-menu>`;

  return {
    codeHtml,
  };
}
