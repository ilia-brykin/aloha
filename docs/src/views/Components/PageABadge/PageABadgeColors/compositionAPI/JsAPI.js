export default function JsAPI() {
  const codeJs = `import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeColors",
  components: {
    ABadge,
  },
  setup() {
    const colors = ["primary", "secondary", "success", "danger", "warning", "info"];

    return {
      colors,
    };
  },
};`;

  return {
    codeJs,
  };
}
