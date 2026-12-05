import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AGet,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageAGetFilterMultiple",
  components: {
    AGet,
    AlohaExample,
  },
  setup() {
    const user = { title: "aloha vue components" };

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
