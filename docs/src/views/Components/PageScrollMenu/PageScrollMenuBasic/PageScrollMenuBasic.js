import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AScrollMenu,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageScrollMenuBasic",
  components: {
    AlohaExample,
    AScrollMenu,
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
