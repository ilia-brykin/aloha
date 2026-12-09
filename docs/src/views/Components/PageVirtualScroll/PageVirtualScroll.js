import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import PageVirtualScrollCombobox from "./PageVirtualScrollCombobox/PageVirtualScrollCombobox.vue";
import PageVirtualScrollList from "./PageVirtualScrollList/PageVirtualScrollList.vue";
import PageVirtualScrollSelect from "./PageVirtualScrollSelect/PageVirtualScrollSelect.vue";
import PageVirtualScrollTable from "./PageVirtualScrollTable/PageVirtualScrollTable.vue";
import PageVirtualScrollTablePage from "./PageVirtualScrollTablePage/PageVirtualScrollTablePage.vue";
import PageVirtualScrollTableTree from "./PageVirtualScrollTableTree/PageVirtualScrollTableTree.vue";
import PageVirtualScrollTree from "./PageVirtualScrollTree/PageVirtualScrollTree.vue";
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
    PageVirtualScrollCombobox,
    PageVirtualScrollList,
    PageVirtualScrollSelect,
    PageVirtualScrollTable,
    PageVirtualScrollTablePage,
    PageVirtualScrollTableTree,
    PageVirtualScrollTree,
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
