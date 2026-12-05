import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import PageInViewExample from "./PageInViewExample/PageInViewExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageInView",
  components: {
    AlohaPage,
    ATranslation,
    PageInViewExample,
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
