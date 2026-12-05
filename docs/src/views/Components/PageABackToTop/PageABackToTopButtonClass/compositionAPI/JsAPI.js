export default function JsAPI() {
  const codeJs = `import {
  ABackToTop,
} from "aloha-vue";

export default {
  name: "PageABackToTopButtonClass",
  components: {
    ABackToTop,
  },
};`;

  return {
    codeJs,
  };
}
