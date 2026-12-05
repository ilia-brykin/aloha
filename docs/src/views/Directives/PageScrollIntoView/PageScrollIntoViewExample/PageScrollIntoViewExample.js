import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AButton,
  AScrollIntoView,
  ATranslation,
} from "aloha-vue";

import CodeAPI from "./compositionAPI/CodeAPI";

export default {
  name: "PageScrollIntoViewExample",
  components: {
    AButton,
    AlohaExample,
    ATranslation,
  },
  directives: {
    AScrollIntoView,
  },
  setup() {
    const isScroll = ref(false);

    const scrollToLast = () => {
      isScroll.value = false;
      // the directive scrolls when the value changes from false to true
      setTimeout(() => {
        isScroll.value = true;
      }, 0);
    };

    return {
      ...CodeAPI(),
      isScroll,
      scrollToLast,
    };
  },
};
