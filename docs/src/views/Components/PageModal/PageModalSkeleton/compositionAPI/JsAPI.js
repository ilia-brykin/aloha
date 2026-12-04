export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  name: "PageModalSkeleton",
  components: {
    AButton,
    AModal,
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
    const isModalVisible = ref(false);

    const open = () => {
      isModalVisible.value = true;
      load();
    };

    const close = () => {
      isModalVisible.value = false;
    };

    return {
      close,
      isModalVisible,
      load,
      loading,
      open,
    };
  },
};`;

  return {
    codeJs,
  };
}
