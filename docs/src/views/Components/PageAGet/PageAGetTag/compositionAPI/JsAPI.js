export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetTag",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`;

  return {
    codeJs,
  };
}
