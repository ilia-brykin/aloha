export default function JsAPI() {
  const codeJs = `import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilterBoolean",
  components: {
    AGet,
  },
  setup() {
    const user = { isActive: true, isArchived: false };

    return {
      user,
    };
  },
};`;

  return {
    codeJs,
  };
}
