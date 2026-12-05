export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilter",
  components: {
    AGet,
  },
  setup() {
    const user = { size: 3145728 };

    return {
      user,
    };
  },
};`;

  return {
    codeJs,
  };
}
