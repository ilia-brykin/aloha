export default function JsAPI() {
  const codeJs = `import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeCount",
  components: {
    ABadge,
  },
};`;

  return {
    codeJs,
  };
}
