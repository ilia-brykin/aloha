import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import PageABadgeBasic from "./PageABadgeBasic/PageABadgeBasic.vue";
import PageABadgeColors from "./PageABadgeColors/PageABadgeColors.vue";
import PageABadgeCount from "./PageABadgeCount/PageABadgeCount.vue";
import PageABadgeFloating from "./PageABadgeFloating/PageABadgeFloating.vue";
import PageABadgePill from "./PageABadgePill/PageABadgePill.vue";
import PageABadgeScreenReader from "./PageABadgeScreenReader/PageABadgeScreenReader.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";
import SlotsAPI from "./compositionAPI/SlotsAPI";

export default {
  name: "PageABadge",
  components: {
    AlohaPage,
    AlohaTableProps,
    ATranslation,
    PageABadgeBasic,
    PageABadgeColors,
    PageABadgePill,
    PageABadgeCount,
    PageABadgeFloating,
    PageABadgeScreenReader,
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

    return {
      dataProps,
      dataSlots,
      pageTitle,
    };
  },
};
