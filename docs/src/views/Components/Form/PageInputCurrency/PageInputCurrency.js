import AlohaPage from "../../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import AlohaTranslationVisibilityExample from "../../../../global/components/AlohaTranslationVisibilityExample/AlohaTranslationVisibilityExample.vue";
import PageInputCurrencyBasic from "./PageInputCurrencyBasic/PageInputCurrencyBasic.vue";
import PageInputCurrencyChange from "./PageInputCurrencyChange/PageInputCurrencyChange.vue";
import PageInputCurrencyControlsType from "./PageInputCurrencyControlsType/PageInputCurrencyControlsType.vue";
import PageInputCurrencyDecimalDivider from "./PageInputCurrencyDecimalDivider/PageInputCurrencyDecimalDivider.vue";
import PageInputCurrencyDecimalPartLength from "./PageInputCurrencyDecimalPartLength/PageInputCurrencyDecimalPartLength.vue";
import PageInputCurrencyErrorIcon from "./PageInputCurrencyErrorIcon/PageInputCurrencyErrorIcon.vue";
import PageInputCurrencyErrors from "./PageInputCurrencyErrors/PageInputCurrencyErrors.vue";
import PageInputCurrencyHelpText from "./PageInputCurrencyHelpText/PageInputCurrencyHelpText.vue";
import PageInputCurrencyLabelDescription from "./PageInputCurrencyLabelDescription/PageInputCurrencyLabelDescription.vue";
import PageInputCurrencyLabelPosition from "./PageInputCurrencyLabelPosition/PageInputCurrencyLabelPosition.vue";
import PageInputCurrencyLabelScreenReader from "./PageInputCurrencyLabelScreenReader/PageInputCurrencyLabelScreenReader.vue";
import PageInputCurrencyMaxMin from "./PageInputCurrencyMaxMin/PageInputCurrencyMaxMin.vue";
import PageInputCurrencyModelType from "./PageInputCurrencyModelType/PageInputCurrencyModelType.vue";
import PageInputCurrencyReadonly from "./PageInputCurrencyReadonly/PageInputCurrencyReadonly.vue";
import PageInputCurrencyStep from "./PageInputCurrencyStep/PageInputCurrencyStep.vue";
import PageInputCurrencySymbol from "./PageInputCurrencySymbol/PageInputCurrencySymbol.vue";
import PageInputCurrencyThousandDivider from "./PageInputCurrencyThousandDivider/PageInputCurrencyThousandDivider.vue";
import PageInputCurrencyValidationOnChange from "./PageInputCurrencyValidationOnChange/PageInputCurrencyValidationOnChange.vue";
import {
  ATranslation,
} from "aloha-vue";

import EventsAPI from "./compositionAPI/EventsAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";

export default {
  name: "PageInputCurrency",
  components: {
    AlohaTranslationVisibilityExample,
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageInputCurrencyBasic,
    PageInputCurrencyLabelPosition,
    PageInputCurrencyChange,
    PageInputCurrencyControlsType,
    PageInputCurrencyDecimalDivider,
    PageInputCurrencyDecimalPartLength,
    PageInputCurrencyErrorIcon,
    PageInputCurrencyErrors,
    PageInputCurrencyHelpText,
    PageInputCurrencyLabelDescription,
    PageInputCurrencyLabelScreenReader,
    PageInputCurrencyMaxMin,
    PageInputCurrencyModelType,
    PageInputCurrencyReadonly,
    PageInputCurrencyStep,
    PageInputCurrencySymbol,
    PageInputCurrencyThousandDivider,
    PageInputCurrencyValidationOnChange,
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

    return {
      dataEvents,
      dataProps,
      pageTitle,
    };
  },
};
