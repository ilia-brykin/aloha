export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  components: {
    ASelect,
  },
  setup() {
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: \`option_\${ index }\`,
      label: \`Option \${ index + 1 }\`,
    }));
    const model = ref(undefined);
    // 100 groups with 1000 options: the header of a group is a row of the virtual list
    const dataGroups = Array.from({ length: 100000 }, (_, index) => ({
      id: \`option_\${ index }\`,
      label: \`Option \${ index + 1 }\`,
      group: \`Group \${ Math.floor(index / 1000) + 1 }\`,
    }));
    const modelGroups = ref(undefined);

    return {
      data,
      dataGroups,
      model,
      modelGroups,
    };
  },
};`;

  return {
    codeJs,
  };
}
