export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  AFilters,
} from "aloha-vue";

export default {
  name: "PageFiltersRightExample",
  components: {
    AFilters,
  },
  setup() {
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
      filters,
    };
  },
};`;

  return {
    codeJs,
  };
}
