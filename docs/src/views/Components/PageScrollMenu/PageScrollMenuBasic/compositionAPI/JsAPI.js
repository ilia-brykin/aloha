export default function JsAPI() {
  const codeJs = `import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuBasic",
  components: {
    AScrollMenu,
  },
};`;

  return {
    codeJs,
  };
}
