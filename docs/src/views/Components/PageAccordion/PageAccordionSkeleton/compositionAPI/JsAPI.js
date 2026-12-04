export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AAccordion,
} from "aloha-vue";

export default {
  name: "PageAccordionSkeleton",
  components: {
    AButton,
    AAccordion,
  },
  setup() {
    const loading = ref(false);
    let timer;

    const load = () => {
      loading.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        loading.value = false;
      }, 5000);
    };

    onBeforeUnmount(() => {
      clearTimeout(timer);
    });
    const data = [
      { label: "Aloha 1", content: "Lorem ipsum dolor sit amet." },
      { label: "Aloha 2", content: "Consectetur adipiscing elit." },
    ];

    return {
      data,
      load,
      loading,
    };
  },
};`;

  return {
    codeJs,
  };
}
