export default function JsAPI() {
  const codeJs = `import {
  ABackToTop,
} from "aloha-vue";

export default {
  name: "PageABackToTopPlacement",
  components: {
    ABackToTop,
  },
};`;

  return {
    codeJs,
  };
}
