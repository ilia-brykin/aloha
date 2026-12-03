import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import PageResizeExample from "./PageResizeExample/PageResizeExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageResize",
  components: {
    AlohaPage,
    ATranslation,
    PageResizeExample,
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
