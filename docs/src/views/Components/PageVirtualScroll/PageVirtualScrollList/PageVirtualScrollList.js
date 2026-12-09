import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AList,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageVirtualScrollList",
  components: {
    AlohaExample,
    AList,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: `Item ${ index + 1 }`,
    }));

    return {
      codeHtml,
      codeJs,
      data,
    };
  },
};
