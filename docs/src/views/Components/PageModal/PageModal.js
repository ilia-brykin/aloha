import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import PageModalAriaLabel from "./PageModalAriaLabel/PageModalAriaLabel.vue";
import PageModalBasic from "./PageModalBasic/PageModalBasic.vue";
import PageModalBodyHtml from "./PageModalBodyHtml/PageModalBodyHtml.vue";
import PageModalCloseButton from "./PageModalCloseButton/PageModalCloseButton.vue";
import PageModalCloseOnBackdrop from "./PageModalCloseOnBackdrop/PageModalCloseOnBackdrop.vue";
import PageModalFocusReturn from "./PageModalFocusReturn/PageModalFocusReturn.vue";
import PageModalFocusStart from "./PageModalFocusStart/PageModalFocusStart.vue";
import PageModalFooterSticky from "./PageModalFooterSticky/PageModalFooterSticky.vue";
import PageModalInModal from "./PageModalInModal/PageModalInModal.vue";
import PageModalSaveButton from "./PageModalSaveButton/PageModalSaveButton.vue";
import PageModalSelectorClose from "./PageModalSelectorClose/PageModalSelectorClose.vue";
import PageModalSelectorCloseIds from "./PageModalSelectorCloseIds/PageModalSelectorCloseIds.vue";
import PageModalSize from "./PageModalSize/PageModalSize.vue";
import PageModalSkeleton from "./PageModalSkeleton/PageModalSkeleton.vue";
import PageModalSlots from "./PageModalSlots/PageModalSlots.vue";
import {
  ATranslation,
} from "aloha-vue";

import ExposesAPI from "./compositionAPI/ExposesAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import SlotsAPI from "./compositionAPI/SlotsAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";

export default {
  name: "PageModal",
  components: {
    PageModalFocusStart,
    PageModalFocusReturn,
    PageModalCloseOnBackdrop,
    PageModalAriaLabel,
    AlohaPage,

    PageModalSkeleton,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageModalBasic,
    PageModalBodyHtml,
    PageModalCloseButton,
    PageModalFooterSticky,
    PageModalInModal,
    PageModalSaveButton,
    PageModalSelectorClose,
    PageModalSelectorCloseIds,
    PageModalSize,
    PageModalSlots,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataProps,
    } = PropsAPI();

    const {
      dataSlots,
    } = SlotsAPI();

    const {
      dataExposes,
    } = ExposesAPI();

    const {
      dataTranslate,
    } = TranslateAPI();

    return {
      dataExposes,
      dataProps,
      dataSlots,
      dataTranslate,
      pageTitle,
    };
  },
};
