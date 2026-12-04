export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AWizard,
} from "aloha-vue";

export default {
  name: "PageWizardSkeleton",
  components: {
    AButton,
    AWizard,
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
    const steps = [
      { slot: "step1", label: "Step 1", title: "Step 1" },
      { slot: "step2", label: "Step 2", title: "Step 2" },
    ];

    return {
      load,
      loading,
      steps,
    };
  },
};`;

  return {
    codeJs,
  };
}
