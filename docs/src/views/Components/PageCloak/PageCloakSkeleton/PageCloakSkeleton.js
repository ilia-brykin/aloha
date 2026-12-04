import {
  computed,
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  ACloak,
  ARadio,
  ASwitch,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageCloakSkeleton",
  components: {
    ACloak,
    AlohaExample,
    ARadio,
    ASwitch,
  },
  setup() {
    const variant = ref("true");
    const rows = ref(1);
    const title = ref(false);
    const avatar = ref(false);
    const animated = ref(true);

    const dataVariant = [
      { value: "true", label: "true" },
      { value: "object", label: "{ ... }" },
    ];
    const dataRows = [1, 2, 3, 5].map(value => ({ value, label: `${ value }` }));

    const skeleton = computed(() => {
      if (variant.value === "true") {
        return true;
      }
      return {
        rows: rows.value,
        title: title.value,
        avatar: avatar.value,
        animated: animated.value,
      };
    });

    const skeletonJson = computed(() => JSON.stringify(skeleton.value));

    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    return {
      animated,
      avatar,
      codeHtml,
      codeJs,
      dataRows,
      dataVariant,
      rows,
      skeleton,
      skeletonJson,
      title,
      variant,
    };
  },
};
