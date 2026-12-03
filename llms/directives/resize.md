# AResize (Size observer)

**AResize** calls a function when the size of the element changes. It uses **ResizeObserver** and observes the element itself, not the window. The function is called once at the start and after each change.

Value  Description

 `function`  The function that is called with the size of the element.

 `handler`  The same function inside an object.

 `box`  Which box is measured: `content-box` (default), `border-box` or `device-pixel-content-box`.

 `immediate`  `false` skips the first call at the start (default `true`).

## Basic usage

```html
<div
  v-a-resize="onResize"
  class="resizable_box"
>
  Size: {{ width }} × {{ height }}
</div>
```

```js
import {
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
};
```
