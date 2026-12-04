import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AScrollMenu,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageScrollMenuModelValue",
  components: {
    AlohaExample,
    AScrollMenu,
  },
  setup() {
    const activeId = ref();
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      activeId,
      codeHtml,
      codeJs,
    };
  },
};
