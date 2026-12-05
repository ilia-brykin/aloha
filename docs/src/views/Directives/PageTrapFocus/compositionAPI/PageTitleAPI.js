import {
  computed,
} from "vue";

import {
  getTranslatedText,
} from "aloha-vue";


export default function PageTitleAPI() {
  const nameTranslated = computed(() => {
    return getTranslatedText({
      placeholder: "_A_TRAP_FOCUS_DIRECTIVE_NAME_",
    });
  });

  const pageTitle = computed(() => {
    return `ATrapFocus${ nameTranslated.value ? ` (${ nameTranslated.value })` : "" }`;
  });

  return {
    pageTitle,
  };
}
