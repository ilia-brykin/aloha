import {
  ref,
} from "vue";

import AlohaExample from "../../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ADatepicker,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageDatepickerRangeShortcuts",
  components: {
    ADatepicker,
    AlohaExample,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);
    const model3 = ref(undefined);

    const NOW = new Date();
    const YEAR = NOW.getFullYear();
    const MONTH = NOW.getMonth();
    // text is a key of the translation or a text, start and end are the range
    const shortcuts = [
      {
        text: "_PAGE_DATEPICKER_SHORTCUT_THIS_MONTH_",
        start: new Date(YEAR, MONTH, 1),
        end: new Date(YEAR, MONTH + 1, 0),
      },
      {
        text: "_PAGE_DATEPICKER_SHORTCUT_LAST_MONTH_",
        start: new Date(YEAR, MONTH - 1, 1),
        end: new Date(YEAR, MONTH, 0),
      },
      {
        text: "_PAGE_DATEPICKER_SHORTCUT_THIS_YEAR_",
        start: new Date(YEAR, 0, 1),
        end: new Date(YEAR, 11, 31),
      },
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
      model1,
      model2,
      model3,
      shortcuts,
    };
  },
};
