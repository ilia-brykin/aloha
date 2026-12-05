export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";
import {
  ABackToTop,
} from "aloha-vue";

export default {
  name: "PageABackToTopChange",
  components: {
    ABackToTop,
  },
  setup() {
    const isVisible = ref(false);

    return {
      isVisible,
    };
  },
};`;

  return {
    codeJs,
  };
}
