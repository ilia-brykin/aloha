export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AList,
} from "aloha-vue";

export default {
  name: "PageListSkeleton",
  components: {
    AButton,
    AList,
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
      { label: "Aloha 1" },
      { label: "Aloha 2" },
      { label: "Aloha 3" },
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
