export default function CodeAPI() {
  const codeHtmlBasic = `<button
  class="a_btn a_btn_primary"
  type="button"
  @click="show = !show"
>Show the field</button>
<input
  v-if="show"
  v-a-focus
  class="a_form_control a_mt_3"
  value="Aloha"
  aria-label="Aloha"
>`;

  const codeJsBasic = `import {
  ref,
} from "vue";
import {
  AFocus,
} from "aloha-vue";

export default {
  directives: {
    AFocus,
  },
  setup() {
    const show = ref(false);

    return {
      show,
    };
  },
};`;

  const codeHtmlSelect = `<input
  v-if="show"
  v-a-focus.select
  class="a_form_control a_mt_3"
  value="Aloha"
  aria-label="Aloha"
>
<!-- the same with options -->
<div v-a-focus="{ selector: 'input', select: true, delay: 100 }">
  <input class="a_form_control" value="Aloha" aria-label="Aloha">
</div>`;

  return {
    codeHtmlBasic,
    codeJsBasic,
    codeHtmlSelect,
  };
}
