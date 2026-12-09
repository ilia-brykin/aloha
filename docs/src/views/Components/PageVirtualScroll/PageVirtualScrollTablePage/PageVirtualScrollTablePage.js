import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ATable,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageVirtualScrollTablePage",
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
      { id: "id", label: "ID", keyLabel: "id" },
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "city", label: "City", keyLabel: "city" },
    ];
    const CITIES = ["Köln", "Düsseldorf", "Berlin", "Hamburg", "München"];
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index + 1,
      name: `Row ${ index + 1 }`,
      city: CITIES[index % CITIES.length],
    }));

    return {
      codeHtml,
      codeJs,
      columns,
      data,
    };
  },
};
