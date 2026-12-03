export default function CodeAPI() {
  const codeHtmlBasic = `<div
  v-a-resize="onResize"
  class="resizable_box"
>
  Size: {{ width }} × {{ height }}
</div>`;

  const codeJsBasic = `import {
  ref,
} from "vue";
import {
  AResize,
} from "aloha-vue";

export default {
  directives: {
    AResize,
  },
  setup() {
    const width = ref(0);
    const height = ref(0);

    const onResize = info => {
      width.value = Math.round(info.width);
      height.value = Math.round(info.height);
    };

    return {
      height,
      onResize,
      width,
    };
  },
};`;

  return {
    codeHtmlBasic,
    codeJsBasic,
  };
}
