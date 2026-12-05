import {
  computed,
} from "vue";

import {
  getTranslatedText,
} from "aloha-vue";


export default function PageTitleAPI() {
  const nameTranslated = computed(() => {
    return getTranslatedText({
      placeholder: "_A_SCROLL_INTO_VIEW_DIRECTIVE_NAME_",
    });
  });

  const pageTitle = computed(() => {
    return `AScrollIntoView${ nameTranslated.value ? ` (${ nameTranslated.value })` : "" }`;
  });

  return {
    pageTitle,
  };
}
