import {
  onBeforeUnmount,
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AButton,
  AModalForm,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageModalFormSkeleton",
  components: {
    AButton,
    AlohaExample,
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

    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      close,
      codeHtml,
      codeJs,
      dataForm,
      isModalVisible,
      load,
      loading,
      model,
      open,
    };
  },
};
