import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AFocus,
  ATranslation,
} from "aloha-vue";

import CodeAPI from "./compositionAPI/CodeAPI";

export default {
  name: "PageFocusExample",
  components: {
    AlohaExample,
    ATranslation,
  },
  directives: {
    AFocus,
  },
  setup() {
    const show = ref(false);
    const showSelect = ref(false);

    return {
      ...CodeAPI(),
      show,
      showSelect,
    };
  },
};
