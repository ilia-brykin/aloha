export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ATree,
} from "aloha-vue";

export default {
  components: {
    ATree,
  },
  setup() {
    const data = Array.from({ length: 1000 }, (_, groupIndex) => ({
      id: \`group_\${ groupIndex }\`,
      label: \`Group \${ groupIndex + 1 }\`,
      children: Array.from({ length: 100 }, (__, index) => ({
        id: \`group_\${ groupIndex }_\${ index }\`,
        label: \`Node \${ groupIndex + 1 }.\${ index + 1 }\`,
      })),
    }));
    const selected = ref(undefined);

    return {
      data,
      selected,
    };
  },
};`;

  return {
    codeJs,
  };
}
