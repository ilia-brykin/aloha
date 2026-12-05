import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import PageScrollIntoViewExample from "./PageScrollIntoViewExample/PageScrollIntoViewExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageScrollIntoView",
  components: {
    AlohaPage,
    ATranslation,
    PageScrollIntoViewExample,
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
