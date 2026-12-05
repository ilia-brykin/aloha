import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ABadge,
  AButton,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageABadgeFloating",
  components: {
    AlohaExample,
    ABadge,
    AButton,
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
