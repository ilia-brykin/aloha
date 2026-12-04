export default function JsAPI() {
  const codeJs = `import {
  ACloak,
  ARadio,
  ASwitch,
} from "aloha-vue";
import {
  computed,
  ref,
} from "vue";

export default {
  components: {
    ACloak,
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
    const dataRows = [1, 2, 3, 5].map(value => ({ value, label: \`\${ value }\` }));

    // true: one row. An object sets the props of ASkeleton.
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

    return {
      animated,
      avatar,
      dataRows,
      dataVariant,
      rows,
      skeleton,
      title,
      variant,
    };
  },
};`;

  return {
    codeJs,
  };
}
