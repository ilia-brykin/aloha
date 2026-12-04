export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  ALoading,
} from "aloha-vue";

export default {
  name: "PageLoadingSkeleton",
  components: {
    AButton,
    ALoading,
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

    return {
      load,
      loading,
    };
  },
};`;

  return {
    codeJs,
  };
}
