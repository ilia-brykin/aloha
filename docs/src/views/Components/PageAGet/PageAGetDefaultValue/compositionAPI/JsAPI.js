export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetDefaultValue",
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
