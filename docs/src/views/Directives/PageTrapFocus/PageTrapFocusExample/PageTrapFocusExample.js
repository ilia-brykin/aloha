import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AButton,
  ATranslation,
  ATrapFocus,
} from "aloha-vue";

import CodeAPI from "./compositionAPI/CodeAPI";

export default {
  name: "PageTrapFocusExample",
  components: {
    AButton,
    AlohaExample,
    ATranslation,
  },
  directives: {
    ATrapFocus,
  },
  setup() {
    const isOpen = ref(false);

    return {
      ...CodeAPI(),
      isOpen,
    };
  },
};
