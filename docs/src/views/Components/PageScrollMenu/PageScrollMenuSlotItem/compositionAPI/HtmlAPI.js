export default function HtmlAPI() {
  const codeHtml = `<a-scroll-menu
  container="#scroll_menu_slot"
  scroll-container="#scroll_menu_slot"
  selector="h4"
>
  <template v-slot:item="{ item, isActive, onClick }">
    <a :href="\`#\${ item.id }\`" @click="onClick">{{ item.label }}</a>
  </template>
</a-scroll-menu>`;

  return {
    codeHtml,
  };
}
