export default function JsAPI() {
  const codeJs = `import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuDivider",
  components: {
    AScrollMenu,
  },
  setup() {
    const items = [
      { id: "scroll_menu_divider_1", label: "Section 1" },
      { id: "scroll_menu_divider_2", label: "Section 2" },
      { divider: true },
      { id: "scroll_menu_divider_3", label: "Props" },
      { id: "scroll_menu_divider_4", label: "Events" },
    ];

    return {
      items,
    };
  },
};`;

  return {
    codeJs,
  };
}
