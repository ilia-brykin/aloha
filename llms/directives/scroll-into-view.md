# AScrollIntoView (Scroll to element)

**AScrollIntoView** scrolls the element into the visible area when the value becomes `true`. Without a value it scrolls once on mount. Reduced motion is respected.

Value  Description

 `true / false`  Scrolls when the value changes from `false` to `true`.

 `enabled`  The same inside an object.

 `behavior`  `auto` (default) or `smooth`. The modifier `.smooth` sets smooth.

 `block`  Vertical alignment: `nearest` (default), `start`, `center` or `end`.

 `inline`  Horizontal alignment, the same values as `block`.

 `offset`  Distance in pixels from the top, for example the height of a fixed header.

 `delay`  Delay in milliseconds before the scrolling.

## Basic usage

```html
<div v-a-scroll-into-view="{ enabled: isScroll, behavior: 'smooth' }">...</div>
```

```js
import {
  ref,
} from "vue";
import {
  AScrollIntoView,
} from "aloha-vue";

export default {
  directives: {
    AScrollIntoView,
  },
  setup() {
    const isScroll = ref(false);

    const scrollToLast = () => {
      isScroll.value = true;
    };

    return {
      isScroll,
      scrollToLast,
    };
  },
};
```
