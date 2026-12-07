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
  name: "PageFiltersRightExample",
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

    const filters = [
      {
        type: "text",
        id: "aloha",
        label: "_A_PAGE_FILTER_TEXT_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_PAGE_FILTER_DATE_",
      },
      {
        type: "integer",
        id: "integer",
        label: "_A_PAGE_FILTER_INTEGER_",
      },
    ];

    const appliedModel = ref({});

    return {
      appliedModel,
      codeHtml,
      codeJs,
      filters,
    };
  },
};
