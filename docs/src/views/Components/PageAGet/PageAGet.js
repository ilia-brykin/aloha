import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import AlohaTableProps from "../../../global/components/AlohaTableProps/AlohaTableProps.vue";
import PageAGetBasic from "./PageAGetBasic/PageAGetBasic.vue";
import PageAGetDefaultValue from "./PageAGetDefaultValue/PageAGetDefaultValue.vue";
import PageAGetFilter from "./PageAGetFilter/PageAGetFilter.vue";
import PageAGetFilterBoolean from "./PageAGetFilterBoolean/PageAGetFilterBoolean.vue";
import PageAGetFilterMultiple from "./PageAGetFilterMultiple/PageAGetFilterMultiple.vue";
import PageAGetPath from "./PageAGetPath/PageAGetPath.vue";
import PageAGetReplacedWithDefault from "./PageAGetReplacedWithDefault/PageAGetReplacedWithDefault.vue";
import PageAGetTag from "./PageAGetTag/PageAGetTag.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";
import PropsAPI from "./compositionAPI/PropsAPI";

export default {
  name: "PageAGet",
  components: {
    AlohaPage,
    AlohaTableProps,
    ATranslation,
    PageAGetBasic,
    PageAGetPath,
    PageAGetDefaultValue,
    PageAGetReplacedWithDefault,
    PageAGetFilter,
    PageAGetFilterBoolean,
    PageAGetFilterMultiple,
    PageAGetTag,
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
