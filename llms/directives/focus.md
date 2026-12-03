# AFocus (Set focus)

**AFocus** sets the focus on an element when it is shown. Use it for fields in modal windows and forms. If the element itself cannot get the focus (for example a wrapper), the first focusable element inside it gets the focus.

Value  Description

 `true` / `false`  Switches the focus on or off (default `true`). When the value changes from `false` to `true`, the element gets the focus again.

 `selector`  CSS selector of the descendant that gets the focus. A string value is the same as `{ selector }`.

 `select`  Selects the text of the field. The modifier `.select` does the same.

 `preventScroll`  The page is not scrolled to the element.

 `delay`  Delay in milliseconds (default `0`).

## Focus when the element is shown

```html
<button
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
>
```

```js
import {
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
};
```

## Select the text

```html
<input
  v-if="show"
  v-a-focus.select
  class="a_form_control a_mt_3"
  value="Aloha"
  aria-label="Aloha"
>
<!-- the same with options -->
<div v-a-focus="{ selector: 'input', select: true, delay: 100 }">
  <input class="a_form_control" value="Aloha" aria-label="Aloha">
</div>
```
