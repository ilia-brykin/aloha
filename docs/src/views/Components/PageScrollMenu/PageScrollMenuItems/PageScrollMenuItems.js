import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AScrollMenu,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageScrollMenuItems",
  components: {
    AlohaExample,
    AScrollMenu,
  },
  setup() {
    const items = [
      { id: "items_1", label: "First", level: 1 },
      { id: "items_2", label: "Second", level: 1 },
      { id: "items_3", label: "Third", level: 2 },
    ];
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      items,
      codeHtml,
      codeJs,
    };
  },
};
