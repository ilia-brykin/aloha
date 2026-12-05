import AlohaPage from "../../../global/components/AlohaPage/AlohaPage.vue";
import PageTrapFocusExample from "./PageTrapFocusExample/PageTrapFocusExample.vue";
import {
  ATranslation,
} from "aloha-vue";

import PageTitleAPI from "./compositionAPI/PageTitleAPI";

export default {
  name: "PageTrapFocus",
  components: {
    AlohaPage,
    ATranslation,
    PageTrapFocusExample,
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
