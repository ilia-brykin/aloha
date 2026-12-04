import {
  ALink,
  AMenu,
  ATranslation,
} from "aloha-vue";

import MenuItemsAPI from "./compositionAPI/MenuItemsAPI";

export default {
  name: "TheMenu",
  components: {
    ALink,
    AMenu,
    ATranslation,
  },
  setup() {
    const {
      menuItems,
    } = MenuItemsAPI();

    return {
      menuItems,
    };
  },
};
