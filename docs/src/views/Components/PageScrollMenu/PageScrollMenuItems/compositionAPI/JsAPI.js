export default function JsAPI() {
  const codeJs = `import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuItems",
  components: {
    AScrollMenu,
  },
};`;

  return {
    codeJs,
  };
}
