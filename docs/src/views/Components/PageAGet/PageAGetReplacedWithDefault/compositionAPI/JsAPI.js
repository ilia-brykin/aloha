export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetReplacedWithDefault",
  components: {
    AGet,
  },
  setup() {
    const user = { phone: "" };

    return {
      user,
    };
  },
};`;

  return {
    codeJs,
  };
}
