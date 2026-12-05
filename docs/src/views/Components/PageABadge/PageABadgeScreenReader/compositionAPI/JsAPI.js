export default function JsAPI() {
  const codeJs = `import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeScreenReader",
  components: {
    ABadge,
  },
};`;

  return {
    codeJs,
  };
}
