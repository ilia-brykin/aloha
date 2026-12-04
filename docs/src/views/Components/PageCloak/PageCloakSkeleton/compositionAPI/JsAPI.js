export default function JsAPI() {
  const codeJs = `import {
  ACloak,
} from "aloha-vue";

export default {
  name: "PageCloakSkeleton",
  components: {
    ACloak,
  },
  setup() {
    return {

    };
  },
};`;

  return {
    codeJs,
  };
}
