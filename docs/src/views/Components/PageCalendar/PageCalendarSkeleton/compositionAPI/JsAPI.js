export default function JsAPI() {
  const codeJs = `import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  ACalendar,
} from "aloha-vue";

export default {
  name: "PageCalendarSkeleton",
  components: {
    AButton,
    ACalendar,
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
    const model = ref(undefined);

    return {
      load,
      loading,
      model,
    };
  },
};`;

  return {
    codeJs,
  };
}
