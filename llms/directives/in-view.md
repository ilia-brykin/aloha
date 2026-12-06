# AInView (Visibility observer)

**AInView** calls a function when the element enters or leaves the visible area. It uses **IntersectionObserver**. The function receives `{ isIntersecting, ratio, entry, el }`.

Value  Description

 `function`  The function that is called with the information about the element.

 `handler`  The same function inside an object.

 `once`  Stops observing after the first enter. The modifier `.once` does the same.

 `threshold`  Share of the element (0 to 1 or an array) at which the function is called. Default 0.

 `rootMargin`  Margin around the root, for example `100px`. Default 0px.

 `root`  Scrolling element instead of the window.

## Basic usage

```html
<div v-a-in-view="onInView">...</div>
```

```js
import {
  ref,
} from "vue";
import {
  AInView,
} from "aloha-vue";

export default {
  directives: {
    AInView,
  },
  setup() {
    const isVisible = ref(false);

    const onInView = info => {
      isVisible.value = info.isIntersecting;
    };

    return {
      isVisible,
      onInView,
    };
  },
};
```
