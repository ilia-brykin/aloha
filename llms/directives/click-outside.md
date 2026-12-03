# AClickOutside (Click outside)

**AClickOutside** calls a function when the user clicks or taps outside of the element. The listener starts after the current event, so the click that shows the element does not close it. It works with a mouse and with touch.

Value  Description

 `function`  The function that is called with the event and the element.

 `handler`  The same function inside an object.

 `enabled`  `false` switches the directive off (default `true`).

 `exclude`  Elements, refs, component instances or CSS selectors. A click in them is a click inside.

## Basic usage

```html
<button
  class="a_btn a_btn_primary toggle"
  type="button"
  @click="isOpen = !isOpen"
>Open</button>
<div
  v-if="isOpen"
  v-a-click-outside="{ handler: close, exclude: ['.toggle'] }"
>
  Click outside of this panel to close it.
</div>
```

```js
import {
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
};
```
