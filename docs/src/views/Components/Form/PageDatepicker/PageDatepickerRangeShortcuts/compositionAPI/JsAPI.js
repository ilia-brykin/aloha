export default function JsAPI() {
  const codeJs = `import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeShortcuts",
  components: {
    ADatepicker,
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

    return {
      model1,
      model2,
      model3,
      shortcuts,
    };
  },
};`;

  return {
    codeJs,
  };
}
