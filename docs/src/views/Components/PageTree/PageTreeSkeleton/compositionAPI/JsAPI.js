export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeSkeleton",
  components: {
    AButton,
    ATree,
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
      { id: "it", label: "IT", children: [{ id: "dev", label: "Development" }] },
      { id: "sales", label: "Sales" },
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
