import {
  onBeforeUnmount,
  ref,
} from "vue";

import AlohaExample from "../../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AButton,
  ATable,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageTableSimpleSkeleton",
  components: {
    AButton,
    AlohaExample,
    ATable,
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
    const columns = [
      { id: "column1", keyLabel: "id", label: "ID" },
      { id: "column2", keyLabel: "name", label: "Name" },
    ];
    const data = [
      { id: 1, name: "Aloha 1" },
      { id: 2, name: "Aloha 2" },
      { id: 3, name: "Aloha 3" },
    ];

    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      codeHtml,
      codeJs,
      columns,
      data,
      load,
      loading,
    };
  },
};
