export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AModalForm,
} from "aloha-vue";

export default {
  name: "PageModalFormSkeleton",
  components: {
    AButton,
    AModalForm,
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
    const model = ref({});
    const dataForm = [
      { type: "text", id: "name", label: "Name" },
      { type: "email", id: "email", label: "E-Mail" },
    ];

    return {
      close,
      dataForm,
      isModalVisible,
      load,
      loading,
      model,
      open,
    };
  },
};`;

  return {
    codeJs,
  };
}
