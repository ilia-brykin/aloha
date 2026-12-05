import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AGet,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageAGetFilter",
  components: {
    AGet,
    AlohaExample,
  },
  setup() {
    const user = { size: 3145728 };

    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      codeHtml,
      codeJs,
      user,
    };
  },
};
