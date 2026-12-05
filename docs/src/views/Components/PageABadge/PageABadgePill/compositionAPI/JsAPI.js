export default function JsAPI() {
  const codeJs = `import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgePill",
  components: {
    ABadge,
  },
};`;

  return {
    codeJs,
  };
}
