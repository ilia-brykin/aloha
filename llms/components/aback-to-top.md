# ABackToTop (Back to top)

The **ABackToTop** component shows a button in the corner of the window after the page has been scrolled down by **offset** pixels. A click scrolls back to the top. It works with the window or with any scrolling element (**scroll-container**) and respects reduced motion.

## Basic usage

Scroll the box down. Without **scroll-container** the button follows the scrolling of the window. In these examples the button sits in the corner of the box.

*props: `scroll-container`, `offset`*

```html
<a-back-to-top
  scroll-container="#content"
  :offset="50"
></a-back-to-top>
```

## Placement

**bottom-end** (default) or **bottom-start**. The side follows the writing direction.

*props: `placement`*

```html
<a-back-to-top
  placement="bottom-start"
></a-back-to-top>
```

## Button class

The classes of the button, for example another color.

*props: `button-class`*

```html
<a-back-to-top
  button-class="a_btn a_btn_primary"
></a-back-to-top>
```

## Event change

**change** is emitted when the button appears or disappears.

*props: `offset`*

```html
<a-back-to-top
  @change="isVisible = $event"
></a-back-to-top>
```

```js
import {
  ref,
} from "vue";
import {
  ABackToTop,
} from "aloha-vue";

export default {
  name: "PageABackToTopChange",
  components: {
    ABackToTop,
  },
  setup() {
    const isVisible = ref(false);

    return {
      isVisible,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| behavior | String | smooth |  | **smooth** or **auto**. With reduced motion it is always **auto**. |
| button-class | String / Object / Array | a_btn a_btn_secondary |  | The classes of the button. |
| offset | Number | 300 |  | The button appears when the scroll position is greater than this value in pixels. |
| placement | String | bottom-end |  | Corner of the window: **bottom-end** or **bottom-start**. |
| scroll-container | String / Object |  |  | Selector or element that scrolls. By default the window is used. |
| title | String | _A_BACK_TO_TOP_TITLE_ |  | Text of the button for screen readers and as a title. Can be a translation placeholder. |

## Events

| name | type | description |
| --- | --- | --- |
| change | Function | Is emitted with **true** or **false** when the button appears or disappears. |
| click | Function | Is emitted after a click. **preventDefault** cancels the scrolling. |

## Exposes

| name | type | description |
| --- | --- | --- |
| isVisible | Object | Ref: **true** while the button is shown. |
| scrollToTop | Function | Scrolls to the top. |

## Translations

| key | en |
| --- | --- |
| `_A_BACK_TO_TOP_TITLE_` | Back to top |
