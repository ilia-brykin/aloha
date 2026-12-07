import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AFilters,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageFiltersRightCenter",
  components: {
    AFilters,
    AlohaExample,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    const data = [
      { id: "aloha_1", label: "Aloha 1" },
      { id: "aloha_2", label: "Aloha 2" },
      { id: "aloha_3", label: "Aloha 3" },
    ];

    const filters = [
      {
        type: "select",
        id: "pinned",
        label: "hasNotClose",
        hasNotClose: true,
        keyId: "id",
        keyLabel: "label",
        deselectable: false,
        data,
      },
      {
        type: "text",
        id: "hidden",
        label: "hideFilterCenter",
        hideFilterCenter: true,
      },
      {
        type: "checkbox",
        id: "checkbox",
        label: "checkbox",
        keyId: "id",
        keyLabel: "label",
        data,
      },
    ];

    const appliedModel = ref({
      pinned: "aloha_1",
      hidden: "Aloha",
      checkbox: ["aloha_2", "aloha_3"],
    });

    return {
      appliedModel,
      codeHtml,
      codeJs,
      filters,
    };
  },
};
