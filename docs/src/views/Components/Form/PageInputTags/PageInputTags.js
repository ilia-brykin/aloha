import AlohaPage from "../../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import AlohaTranslationVisibilityExample from "../../../../global/components/AlohaTranslationVisibilityExample/AlohaTranslationVisibilityExample.vue";
import PageInputTagsBasic from "./PageInputTagsBasic/PageInputTagsBasic.vue";
import PageInputTagsEmails from "./PageInputTagsEmails/PageInputTagsEmails.vue";
import PageInputTagsForm from "./PageInputTagsForm/PageInputTagsForm.vue";
import PageInputTagsLimits from "./PageInputTagsLimits/PageInputTagsLimits.vue";
import PageInputTagsModelKey from "./PageInputTagsModelKey/PageInputTagsModelKey.vue";
import PageInputTagsOrder from "./PageInputTagsOrder/PageInputTagsOrder.vue";
import PageInputTagsSuggestions from "./PageInputTagsSuggestions/PageInputTagsSuggestions.vue";
import PageInputTagsValidation from "./PageInputTagsValidation/PageInputTagsValidation.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";

export default {
  name: "PageInputTags",
  components: {
    AlohaTranslationVisibilityExample,
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageInputTagsBasic,
    PageInputTagsEmails,
    PageInputTagsForm,
    PageInputTagsLimits,
    PageInputTagsModelKey,
    PageInputTagsOrder,
    PageInputTagsSuggestions,
    PageInputTagsValidation,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataEvents,
      dataMethods,
      dataProps,
      dataSlots,
      dataTranslate,
    } = PropsAPI();

    return {
      dataEvents,
      dataMethods,
      dataProps,
      dataSlots,
      dataTranslate,
      pageTitle,
    };
  },
};
