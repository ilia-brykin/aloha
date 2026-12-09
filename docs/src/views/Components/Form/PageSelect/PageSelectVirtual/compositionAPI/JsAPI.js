export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectVirtual",
  components: {
    ASelect,
  },
  setup() {
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: \`option_\${ index }\`,
      label: \`Option \${ index + 1 }\`,
    }));
    const model = ref(undefined);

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
