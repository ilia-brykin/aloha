export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerLabelPosition",
  components: {
    ADatepicker,
  },
  setup() {
    const model = ref("2022-10-18");
    const labelPositions = ["float", "inset", "top"];

    return {
      labelPositions,
      model,
    };
  },
};`;

  return {
    codeJs,
  };
}
