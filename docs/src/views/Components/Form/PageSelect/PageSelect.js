import AlohaPage from "../../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import AlohaTranslationVisibilityExample from "../../../../global/components/AlohaTranslationVisibilityExample/AlohaTranslationVisibilityExample.vue";
import PageSelectBasic from "./PageSelectBasic/PageSelectBasic.vue";
import PageSelectDataExtra from "./PageSelectDataExtra/PageSelectDataExtra.vue";
import PageSelectErrorIcon from "./PageSelectErrorIcon/PageSelectErrorIcon.vue";
import PageSelectExclusiveOption from "./PageSelectExclusiveOption/PageSelectExclusiveOption.vue";
import PageSelectGroup from "./PageSelectGroup/PageSelectGroup.vue";
import PageSelectKeyDisabled from "./PageSelectKeyDisabled/PageSelectKeyDisabled.vue";
import PageSelectLabelDescription from "./PageSelectLabelDescription/PageSelectLabelDescription.vue";
import PageSelectLabelNotFound from "./PageSelectLabelNotFound/PageSelectLabelNotFound.vue";
import PageSelectLabelPosition from "./PageSelectLabelPosition/PageSelectLabelPosition.vue";
import PageSelectModeOnePerGroup from "./PageSelectModeOnePerGroup/PageSelectModeOnePerGroup.vue";
import PageSelectMultiselectCloseable from "./PageSelectMultiselectCloseable/PageSelectMultiselectCloseable.vue";
import PageSelectReadonly from "./PageSelectReadonly/PageSelectReadonly.vue";
import PageSelectRetrieve from "./PageSelectRetrieve/PageSelectRetrieve.vue";
import PageSelectSearch from "./PageSelectSearch/PageSelectSearch.vue";
import PageSelectSearchTextInHtml from "./PageSelectSearchTextInHtml/PageSelectSearchTextInHtml.vue";
import PageSelectShowSelectedFirst from "./PageSelectShowSelectedFirst/PageSelectShowSelectedFirst.vue";
import PageSelectTranslateData from "./PageSelectTranslateData/PageSelectTranslateData.vue";
import PageSelectUrlTemplate from "./PageSelectUrlTemplate/PageSelectUrlTemplate.vue";
import PageSelectVirtual from "./PageSelectVirtual/PageSelectVirtual.vue";
import {
  ATranslation,
} from "aloha-vue";

import EventsAPI from "./compositionAPI/EventsAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";

export default {
  name: "PageSelect",
  components: {
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    AlohaTranslationVisibilityExample,
    ATranslation,
    PageSelectBasic,
    PageSelectDataExtra,
    PageSelectErrorIcon,
    PageSelectExclusiveOption,
    PageSelectGroup,
    PageSelectKeyDisabled,
    PageSelectLabelDescription,
    PageSelectLabelNotFound,
    PageSelectLabelPosition,
    PageSelectModeOnePerGroup,
    PageSelectMultiselectCloseable,
    PageSelectReadonly,
    PageSelectRetrieve,
    PageSelectVirtual,
    PageSelectSearch,
    PageSelectSearchTextInHtml,
    PageSelectShowSelectedFirst,
    PageSelectTranslateData,
    PageSelectUrlTemplate,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataProps,
    } = PropsAPI();

    const {
      dataEvents,
    } = EventsAPI();

    const {
      dataTranslate,
    } = TranslateAPI();

    return {
      dataEvents,
      dataProps,
      dataTranslate,
      pageTitle,
    };
  },
};
