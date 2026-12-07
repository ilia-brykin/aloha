import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AScrollMenu,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageScrollMenuDivider",
  components: {
    AlohaExample,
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

    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      codeHtml,
      codeJs,
      items,
    };
  },
};
