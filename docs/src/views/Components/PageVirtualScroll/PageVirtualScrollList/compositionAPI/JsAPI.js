export default function JsAPI() {
  const codeJs = `import {
  AList,
} from "aloha-vue";

export default {
  components: {
    AList,
  },
  setup() {
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: \`Item \${ index + 1 }\`,
    }));

    return {
      data,
    };
  },
};`;

  return {
    codeJs,
  };
}
