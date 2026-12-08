# ABadge (Badge)

The `ABadge` component shows a short label or a counter. It can stand alone or sit on the corner of another element, for example a button. A count above `max` is shown as `99+`, and a count of 0 is hidden by default.

## Basic usage

Without other props the badge shows the text of `text` in the default color.

*props: `text`*

```html
<a-badge text="New"></a-badge>
```

## Colors

The prop `color` sets the color of the badge.

*props: `color`, `text`*

```html
<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
  <a-badge
    v-for="color in colors"
    :key="color"
    :color="color"
    :text="color"
  ></a-badge>
</div>
```

```js
import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeColors",
  components: {
    ABadge,
  },
  setup() {
    const colors = ["primary", "secondary", "success", "danger", "warning", "info"];

    return {
      colors,
    };
  },
};
```

## Pill

With `is-pill` the badge gets fully rounded corners.

*props: `is-pill`*

```html
<a-badge
  color="primary"
  :is-pill="true"
  text="New"
></a-badge>
```

## Count and max

`count` shows a number. A number above `max` (99 by default) is shown as max with a plus, for example `99+`. A count of 0 is hidden unless `show-zero` is set.

*props: `count`, `max`, `show-zero`*

```html
<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
  <a-badge color="danger" :count="5"></a-badge>
  <a-badge color="danger" :count="120"></a-badge>
  <a-badge color="danger" :count="120" :max="999"></a-badge>
  <a-badge color="danger" :count="0" :show-zero="true"></a-badge>
</div>
```

## Badge on another element

With content in the default slot the badge sits on its corner, `placement` chooses the corner.

*props: `placement`, `text-screen-reader`; slots: `default`*

```html
<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_4">
  <a-badge
    color="success"
    :count="2"
    placement="top-start"
    text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
  >
    <a-button class="a_btn a_btn_secondary" text="Chat"></a-button>
  </a-badge>
  <a-badge color="danger" :count="3">
    <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
  </a-badge>
</div>
```

## Text for screen readers

Screen readers read `text-screen-reader` instead of the visible number, for example 3 unread messages. The text can use the count as a placeholder, other values come from `extra`.

*props: `text-screen-reader`, `extra`*

```html
<a-badge
  color="danger"
  :count="3"
  text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
></a-badge>
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| always-translate | Boolean |  |  | Translates the texts even if they do not start and end with an underscore. |
| color | String |  |  | Color of the badge: `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light` or `dark`. |
| count | Number / String |  |  | Counter. A value above `max` is shown as `max+`. `text` has priority. |
| extra | Object |  |  | Values for the placeholders of the translations. `count` is added automatically. |
| is-dot | Boolean | false |  | Shows a small round badge without text. |
| is-pill | Boolean | false |  | Makes the badge fully round. |
| max | Number | 99 |  | The biggest number that is shown as it is. |
| placement | String | top-end |  | Corner of the content with the default slot: `top-end`, `top-start`, `bottom-end` or `bottom-start`. |
| show-zero | Boolean | false |  | Shows the badge when `count` is 0. |
| tag | String | span |  | The `HTML` tag of the badge. |
| text | String |  |  | Text of the badge. |
| text-screen-reader | String |  |  | Text for screen readers. The visible text is hidden from them then. |

## Slots

| name | description |
| --- | --- |
| default | The element the badge sits on. Without this slot the badge is inline. |
| badge | Content of the badge. Receives `label` and `count`. |
