import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import PageClickOutsideExample from "./PageClickOutsideExample/PageClickOutsideExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageClickOutside",
  components: {
    AlohaPage,
    ATranslation,
    PageClickOutsideExample,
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
