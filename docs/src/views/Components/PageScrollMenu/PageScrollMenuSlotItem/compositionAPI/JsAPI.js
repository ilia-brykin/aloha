export default function JsAPI() {
  const codeJs = `import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuSlotItem",
  components: {
    AScrollMenu,
  },
};`;

  return {
    codeJs,
  };
}
