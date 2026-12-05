export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilterMultiple",
  components: {
    AGet,
  },
  setup() {
    const user = { title: "aloha vue components" };

    return {
      user,
    };
  },
};`;

  return {
    codeJs,
  };
}
