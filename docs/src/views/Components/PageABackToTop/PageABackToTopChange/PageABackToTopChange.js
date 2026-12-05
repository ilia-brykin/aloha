import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ABackToTop,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageABackToTopChange",
  components: {
    ABackToTop,
    AlohaExample,
  },
  setup() {
    const isVisible = ref(false);

    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      isVisible,
      codeHtml,
      codeJs,
    };
  },
};
