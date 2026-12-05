export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetPath",
  components: {
    AGet,
  },
  setup() {
    const user = { tags: ["vue", "docs"] };

    return {
      user,
    };
  },
};`;

  return {
    codeJs,
  };
}
