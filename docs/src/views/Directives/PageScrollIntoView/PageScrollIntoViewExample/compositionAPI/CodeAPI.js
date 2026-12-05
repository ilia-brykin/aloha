export default function CodeAPI() {
  const codeHtmlBasic = `<div v-a-scroll-into-view="{ enabled: isScroll, behavior: 'smooth' }">...</div>`;

  const codeJsBasic = `import {
  ref,
} from "vue";
import {
  AScrollIntoView,
} from "aloha-vue";

export default {
  directives: {
    AScrollIntoView,
  },
  setup() {
    const isScroll = ref(false);

    const scrollToLast = () => {
      isScroll.value = true;
    };

    return {
      isScroll,
      scrollToLast,
    };
  },
};`;

  return {
    codeHtmlBasic,
    codeJsBasic,
  };
}
