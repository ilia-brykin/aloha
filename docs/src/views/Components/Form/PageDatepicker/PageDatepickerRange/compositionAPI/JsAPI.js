export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerRange",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(["2026-03-02T09:00", "2026-03-06T17:30"]);

    return {
      model1,
      model2,
    };
  },
};`;

  return {
    codeJs,
  };
}
