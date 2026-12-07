import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import PageFiltersRightCenter from "./PageFiltersRightCenter/PageFiltersRightCenter.vue";
import PageFiltersRightContent from "./PageFiltersRightContent/PageFiltersRightContent.vue";
import PageFiltersRightExample from "./PageFiltersRightExample/PageFiltersRightExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import EventsAPI from "./compositionAPI/EventsAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import SlotsAPI from "./compositionAPI/SlotsAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";

export default {
  name: "PageFiltersRight",
  components: {
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageFiltersRightCenter,
    PageFiltersRightContent,
    PageFiltersRightExample,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataFilterOptions,
      dataProps,
    } = PropsAPI();

    const {
      dataSlots,
    } = SlotsAPI();

    const {
      dataEvents,
    } = EventsAPI();

    const {
      dataTranslate,
    } = TranslateAPI();

    return {
      dataEvents,
      dataFilterOptions,
      dataProps,
      dataSlots,
      dataTranslate,
      pageTitle,
    };
  },
};
