import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ASelect,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageVirtualScrollSelect",
  components: {
    AlohaExample,
    ASelect,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: `option_${ index }`,
      label: `Option ${ index + 1 }`,
    }));
    const model = ref(undefined);
    // 100 groups with 1000 options: the header of a group is a row of the virtual list
    const dataGroups = Array.from({ length: 100000 }, (_, index) => ({
      id: `option_${ index }`,
      label: `Option ${ index + 1 }`,
      group: `Group ${ Math.floor(index / 1000) + 1 }`,
    }));
    const modelGroups = ref(undefined);

    return {
      codeHtml,
      codeJs,
      data,
      dataGroups,
      model,
      modelGroups,
    };
  },
};
