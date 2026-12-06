# ABadge (Badge)

The **ABadge** component shows a short label or a counter. It can stand alone or sit on the corner of another element, for example a button. A count above **max** is shown as **99+**, and a count of 0 is hidden by default.

## Basic usage

```html
<a-badge text="New"></a-badge>
```

## Colors

```html
<a-badge
  v-for="color in colors"
  :key="color"
  :color="color"
  :text="color"
></a-badge>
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

```html
<a-badge
  color="primary"
  is-pill
  text="New"
></a-badge>
```

## Count and max

```html
<a-badge color="danger" :count="5"></a-badge>
<a-badge color="danger" :count="120"></a-badge>
<a-badge color="danger" :count="120" :max="999"></a-badge>
<a-badge color="danger" :count="0" show-zero></a-badge>
```

## Badge on another element

```html
<a-badge color="danger" :count="3">
  <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
</a-badge>
<a-badge color="success" is-dot placement="top-start">
  <a-button class="a_btn a_btn_secondary" text="Online"></a-button>
</a-badge>
```

## Text for screen readers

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
| color | String |  |  | Color of the badge: **primary**, **secondary**, **success**, **danger**, **warning**, **info**, **light** or **dark**. |
| count | Number / String |  |  | Counter. A value above **max** is shown as **max+**. **text** has priority. |
| extra | Object |  |  | Values for the placeholders of the translations. **count** is added automatically. |
| is-dot | Boolean | false |  | Shows a small round badge without text. |
| is-pill | Boolean | false |  | Makes the badge fully round. |
| max | Number | 99 |  | The biggest number that is shown as it is. |
| placement | String | top-end |  | Corner of the content with the default slot: **top-end**, **top-start**, **bottom-end** or **bottom-start**. |
| show-zero | Boolean | false |  | Shows the badge when **count** is 0. |
| tag | String | span |  | The **HTML** tag of the badge. |
| text | String |  |  | Text of the badge. |
| text-screen-reader | String |  |  | Text for screen readers. The visible text is hidden from them then. |

## Slots

| name | description |
| --- | --- |
| default | The element the badge sits on. Without this slot the badge is inline. |
| badge | Content of the badge. Receives **label** and **count**. |
