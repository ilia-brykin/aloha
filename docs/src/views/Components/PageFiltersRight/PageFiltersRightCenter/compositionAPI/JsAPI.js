export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  AFilters,
} from "aloha-vue";

export default {
  name: "PageFiltersRightCenter",
  components: {
    AFilters,
  },
  setup() {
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
      filters,
    };
  },
};`;

  return {
    codeJs,
  };
}
