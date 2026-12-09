import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ACombobox,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageVirtualScrollCombobox",
  components: {
    AlohaExample,
    ACombobox,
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
      label: `Street ${ index + 1 }`,
    }));
    const model = ref("");

    return {
      codeHtml,
      codeJs,
      data,
      model,
    };
  },
};
