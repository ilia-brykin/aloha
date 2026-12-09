import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ATree,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageVirtualScrollTree",
  components: {
    AlohaExample,
    ATree,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    const data = Array.from({ length: 1000 }, (_, groupIndex) => ({
      id: `group_${ groupIndex }`,
      label: `Group ${ groupIndex + 1 }`,
      children: Array.from({ length: 100 }, (__, index) => ({
        id: `group_${ groupIndex }_${ index }`,
        label: `Node ${ groupIndex + 1 }.${ index + 1 }`,
      })),
    }));
    const selected = ref(undefined);

    return {
      codeHtml,
      codeJs,
      data,
      selected,
    };
  },
};
