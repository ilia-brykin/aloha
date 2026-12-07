import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import AlohaTableTranslate from "../../../global/components/AlohaTableTranslate/AlohaTableTranslate.vue";
import PageScrollMenuBasic from "./PageScrollMenuBasic/PageScrollMenuBasic.vue";
import PageScrollMenuDivider from "./PageScrollMenuDivider/PageScrollMenuDivider.vue";
import PageScrollMenuItems from "./PageScrollMenuItems/PageScrollMenuItems.vue";
import PageScrollMenuModelValue from "./PageScrollMenuModelValue/PageScrollMenuModelValue.vue";
import PageScrollMenuSlotItem from "./PageScrollMenuSlotItem/PageScrollMenuSlotItem.vue";
import {
  ATranslation,
} from "aloha-vue";

import EventsAPI from "./compositionAPI/EventsAPI";
import ExposesAPI from "./compositionAPI/ExposesAPI";
import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import SlotsAPI from "./compositionAPI/SlotsAPI";
import TranslateAPI from "./compositionAPI/TranslateAPI";

export default {
  name: "PageScrollMenu",
  components: {
    AlohaPage,
    AlohaTableProps,
    AlohaTableTranslate,
    ATranslation,
    PageScrollMenuBasic,
    PageScrollMenuDivider,
    PageScrollMenuItems,
    PageScrollMenuModelValue,
    PageScrollMenuSlotItem,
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
      dataSlots,
    } = SlotsAPI();

    const {
      dataTranslate,
    } = TranslateAPI();

    return {
      dataEvents,
      dataExposes,
      dataProps,
      dataSlots,
      dataTranslate,
      pageTitle,
    };
  },
};
