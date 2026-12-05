export default function JsAPI() {
  const codeJs = `import {
  ABadge,
  AButton,
} from "aloha-vue";

export default {
  name: "PageABadgeFloating",
  components: {
    ABadge,
    AButton,
  },
};`;

  return {
    codeJs,
  };
}
