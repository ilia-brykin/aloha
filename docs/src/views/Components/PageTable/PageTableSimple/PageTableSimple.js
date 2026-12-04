import AlohaPage from "../../../../global/components/AlohaPage/AlohaPage.vue";
import PageTableSimpleColumnsGroupedExample from "./PageTableSimpleColumnsGroupedExample/PageTableSimpleColumnsGroupedExample.vue";
import PageTableSimpleExample from "./PageTableSimpleExample/PageTableSimpleExample.vue";
import PageTableSimpleIsSimpleTableExample from "./PageTableSimpleIsSimpleTableExample/PageTableSimpleIsSimpleTableExample.vue";
import PageTableSimpleIsStripedExample from "./PageTableSimpleIsStripedExample/PageTableSimpleIsStripedExample.vue";
import PageTableSimpleMobileSlotsExample from "./PageTableSimpleMobileSlotsExample/PageTableSimpleMobileSlotsExample.vue";
import PageTableSimpleSkeleton from "./PageTableSimpleSkeleton/PageTableSimpleSkeleton.vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageTableSimple",
  components: {
    AlohaPage,

    PageTableSimpleSkeleton,
    PageTableSimpleColumnsGroupedExample,
    PageTableSimpleExample,
    PageTableSimpleIsSimpleTableExample,
    PageTableSimpleIsStripedExample,
    PageTableSimpleMobileSlotsExample,
  },
  setup() {
    const {
      pageTitle,
    } = PageTitleAPI();

    return {
      pageTitle,
    };
  },

};
