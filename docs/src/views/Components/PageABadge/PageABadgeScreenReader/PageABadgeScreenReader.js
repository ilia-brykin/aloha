import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ABadge,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageABadgeScreenReader",
  components: {
    AlohaExample,
    ABadge,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      codeHtml,
      codeJs,
    };
  },
};
