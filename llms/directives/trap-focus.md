# ATrapFocus (Focus trap)

**ATrapFocus** keeps the keyboard focus inside the element. Tab on the last element goes to the first one and Shift+Tab on the first goes to the last one. When the trap is switched off, the focus returns to the previous element. Use it for dialogs and panels.

Value  Description

 `true / false`  Switches the trap on and off. Without a value the trap is on while the element exists.

 `selector`  A CSS selector of the element that gets the focus at the start. The same as `initialFocus`.

 `enabled`  The same as `true / false` inside an object.

 `initialFocus`  A CSS selector, or `false` to leave the focus where it is. By default the first focusable element gets the focus.

 `restoreFocus`  `false` keeps the focus where it is when the trap is switched off (default `true`).

 `delay`  Delay in milliseconds before the first focus.

## Basic usage

```html
<div
  v-if="isOpen"
  v-a-trap-focus
>
  <input type="text">
  <input type="text">
  <button @click="isOpen = false">Close</button>
</div>
```

```js
import {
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
};
```
