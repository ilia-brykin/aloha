import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import PageVirtualScrollSelect from "./PageVirtualScrollSelect/PageVirtualScrollSelect.vue";
import PageVirtualScrollTable from "./PageVirtualScrollTable/PageVirtualScrollTable.vue";
import PageVirtualScrollTablePage from "./PageVirtualScrollTablePage/PageVirtualScrollTablePage.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";

export default {
  name: "PageVirtualScroll",
  components: {
    AlohaPage,
    AlohaTableProps,
    ATranslation,
    PageVirtualScrollSelect,
    PageVirtualScrollTable,
    PageVirtualScrollTablePage,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    const {
      dataProps,
    } = PropsAPI();

    return {
      dataProps,
      pageTitle,
    };
  },
};
