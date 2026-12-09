import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ATable,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageVirtualScrollTableTree",
  components: {
    AlohaExample,
    ATable,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    const columns = [
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "id", label: "ID", keyLabel: "id" },
    ];
    const data = Array.from({ length: 10000 }, (_, index) => ({
      id: `${ index + 1 }`,
      name: `Row ${ index + 1 }`,
      children: Array.from({ length: 10 }, (__, childIndex) => ({
        id: `${ index + 1 }.${ childIndex + 1 }`,
        name: `Child ${ index + 1 }.${ childIndex + 1 }`,
      })),
    }));

    return {
      codeHtml,
      codeJs,
      columns,
      data,
    };
  },
};
