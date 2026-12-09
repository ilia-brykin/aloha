export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: \`Street \${ index + 1 }\`,
    }));
    const model = ref("");

    return {
      data,
      model,
    };
  },
};`;

  return {
    codeJs,
  };
}
