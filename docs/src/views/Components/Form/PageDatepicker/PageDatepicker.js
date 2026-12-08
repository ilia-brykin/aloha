import AlohaPage from "../../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import AlohaTranslationVisibilityExample from "../../../../global/components/AlohaTranslationVisibilityExample/AlohaTranslationVisibilityExample.vue";
import PageDatepickerBasic from "./PageDatepickerBasic/PageDatepickerBasic.vue";
import PageDatepickerErrorIcon from "./PageDatepickerErrorIcon/PageDatepickerErrorIcon.vue";
import PageDatepickerLabelDescription from "./PageDatepickerLabelDescription/PageDatepickerLabelDescription.vue";
import PageDatepickerLabelPosition from "./PageDatepickerLabelPosition/PageDatepickerLabelPosition.vue";
import PageDatepickerMaxMinDate from "./PageDatepickerMaxMinDate/PageDatepickerMaxMinDate.vue";
import PageDatepickerPlaceholderDefault from "./PageDatepickerPlaceholderDefault/PageDatepickerPlaceholderDefault.vue";
import PageDatepickerRange from "./PageDatepickerRange/PageDatepickerRange.vue";
import PageDatepickerRangeShortcuts from "./PageDatepickerRangeShortcuts/PageDatepickerRangeShortcuts.vue";
import PageDatepickerReadonly from "./PageDatepickerReadonly/PageDatepickerReadonly.vue";
import PageDatepickerStartDate from "./PageDatepickerStartDate/PageDatepickerStartDate.vue";
import PageDatepickerTimePrecision from "./PageDatepickerTimePrecision/PageDatepickerTimePrecision.vue";
import PageDatepickerType from "./PageDatepickerType/PageDatepickerType.vue";
import {
  ATranslation,
} from "aloha-vue";

import EventsAPI from "./compositionAPI/EventsAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";

export default {
  name: "PageDatepicker",
  components: {
    AlohaTranslationVisibilityExample,
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageDatepickerBasic,
    PageDatepickerLabelPosition,
    PageDatepickerErrorIcon,
    PageDatepickerLabelDescription,
    PageDatepickerMaxMinDate,
    PageDatepickerPlaceholderDefault,
    PageDatepickerRange,
    PageDatepickerRangeShortcuts,
    PageDatepickerReadonly,
    PageDatepickerStartDate,
    PageDatepickerTimePrecision,
    PageDatepickerType,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataProps,
    } = PropsAPI();

    const {
      dataTranslate,
    } = TranslateAPI();

    const {
      dataEvents,
    } = EventsAPI();

    return {
      dataEvents,
      dataProps,
      dataTranslate,
      pageTitle,
    };
  },
};
