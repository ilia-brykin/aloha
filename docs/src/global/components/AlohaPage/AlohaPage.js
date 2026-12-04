import {
  APageTabTitle,
  AScrollMenu,
  ATranslation,
} from "aloha-vue";

export default {
  name: "AlohaPage",
  components: {
    APageTabTitle,
    AScrollMenu,
    ATranslation,
  },
  props: {
    isScrollMenu: {
      type: Boolean,
      required: false,
      default: true,
    },
    pageTitle: {
      type: String,
      required: true,
    },
    pageTitleH1: {
      type: String,
      required: false,
      default: undefined,
    },
  },
};
