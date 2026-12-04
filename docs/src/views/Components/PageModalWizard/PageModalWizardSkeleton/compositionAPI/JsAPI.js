export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AModalWizard,
} from "aloha-vue";

export default {
  name: "PageModalWizardSkeleton",
  components: {
    AButton,
    AModalWizard,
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
    const steps = [
      { slot: "step1", label: "Step 1", title: "Step 1" },
      { slot: "step2", label: "Step 2", title: "Step 2" },
    ];

    return {
      close,
      isModalVisible,
      load,
      loading,
      open,
      steps,
    };
  },
};`;

  return {
    codeJs,
  };
}
