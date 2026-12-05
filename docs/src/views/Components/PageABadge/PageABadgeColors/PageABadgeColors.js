import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ABadge,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageABadgeColors",
  components: {
    AlohaExample,
    ABadge,
  },
  setup() {
    const colors = ["primary", "secondary", "success", "danger", "warning", "info"];
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      colors,
      codeHtml,
      codeJs,
    };
  },
};
