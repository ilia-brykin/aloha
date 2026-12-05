export default function JsAPI() {
  const codeJs = `import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeBasic",
  components: {
    ABadge,
  },
};`;

  return {
    codeJs,
  };
}
