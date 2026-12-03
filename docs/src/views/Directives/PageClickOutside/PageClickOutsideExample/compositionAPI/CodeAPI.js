export default function CodeAPI() {
  const codeHtmlBasic = `<button
  class="a_btn a_btn_primary toggle"
  type="button"
  @click="isOpen = !isOpen"
>Open</button>
<div
  v-if="isOpen"
  v-a-click-outside="{ handler: close, exclude: ['.toggle'] }"
>
  Click outside of this panel to close it.
</div>`;

  const codeJsBasic = `import {
  ref,
} from "vue";
import {
  AClickOutside,
} from "aloha-vue";

export default {
  directives: {
    AClickOutside,
  },
  setup() {
    const isOpen = ref(false);

    const close = () => {
      isOpen.value = false;
    };

    return {
      close,
      isOpen,
    };
  },
};`;

  return {
    codeHtmlBasic,
    codeJsBasic,
  };
}
