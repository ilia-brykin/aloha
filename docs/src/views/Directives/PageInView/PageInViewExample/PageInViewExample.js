import {
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AInView,
  ATranslation,
} from "aloha-vue";

import CodeAPI from "./compositionAPI/CodeAPI";

export default {
  name: "PageInViewExample",
  components: {
    AlohaExample,
    ATranslation,
  },
  directives: {
    AInView,
  },
  setup() {
    const isVisible = ref(false);

    const onInView = info => {
      isVisible.value = info.isIntersecting;
    };

    return {
      ...CodeAPI(),
      isVisible,
      onInView,
    };
  },
};
