import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import PageABackToTopBasic from "./PageABackToTopBasic/PageABackToTopBasic.vue";
import PageABackToTopButtonClass from "./PageABackToTopButtonClass/PageABackToTopButtonClass.vue";
import PageABackToTopChange from "./PageABackToTopChange/PageABackToTopChange.vue";
import PageABackToTopPlacement from "./PageABackToTopPlacement/PageABackToTopPlacement.vue";
import {
  ATranslation,
} from "aloha-vue";

import EventsAPI from "./compositionAPI/EventsAPI";
import ExposesAPI from "./compositionAPI/ExposesAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";

export default {
  name: "PageABackToTop",
  components: {
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageABackToTopBasic,
    PageABackToTopPlacement,
    PageABackToTopButtonClass,
    PageABackToTopChange,
  },
  setup() {
    const {
      dataEvents,
    } = EventsAPI();

    const {
      dataExposes,
    } = ExposesAPI();

    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataProps,
    } = PropsAPI();

    const {
      dataTranslate,
    } = TranslateAPI();

    return {
      dataEvents,
      dataExposes,
      dataProps,
      dataTranslate,
      pageTitle,
    };
  },
};
