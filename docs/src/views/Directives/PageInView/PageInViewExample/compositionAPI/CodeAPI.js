export default function CodeAPI() {
  const codeHtmlBasic = `<div v-a-in-view="onInView">...</div>`;

  const codeJsBasic = `import {
  ref,
} from "vue";
import {
  AInView,
} from "aloha-vue";

export default {
  directives: {
    AInView,
  },
  setup() {
    const isVisible = ref(false);

    const onInView = info => {
      isVisible.value = info.isIntersecting;
    };

    return {
      isVisible,
      onInView,
    };
  },
};`;

  return {
    codeHtmlBasic,
    codeJsBasic,
  };
}
