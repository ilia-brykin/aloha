export default function CodeAPI() {
  const codeHtmlBasic = `<div
  v-if="isOpen"
  v-a-trap-focus
>
  <input type="text">
  <input type="text">
  <button @click="isOpen = false">Close</button>
</div>`;

  const codeJsBasic = `import {
  ref,
} from "vue";
import {
  ATrapFocus,
} from "aloha-vue";

export default {
  directives: {
    ATrapFocus,
  },
  setup() {
    const isOpen = ref(false);

    return {
      isOpen,
    };
  },
};`;

  return {
    codeHtmlBasic,
    codeJsBasic,
  };
}
