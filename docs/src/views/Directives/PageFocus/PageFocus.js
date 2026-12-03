import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import PageFocusExample from "./PageFocusExample/PageFocusExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageFocus",
  components: {
    AlohaPage,
    ATranslation,
    PageFocusExample,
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
