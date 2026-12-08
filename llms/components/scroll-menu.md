# AScrollMenu (Page contents)

The **AScrollMenu** component builds a table of contents from the headings of a page and highlights the section that is currently visible. A click scrolls smoothly to the section and updates the URL hash. It is rendered automatically on the right side of every documentation page.

## Basic usage

```html
<a-scroll-menu
  container="#scroll_menu_basic"
  scroll-container="#scroll_menu_basic"
  selector="h4"
></a-scroll-menu>
```

## Manual items

```html
<a-scroll-menu
  container="#scroll_menu_items"
  scroll-container="#scroll_menu_items"
  :items="items"
></a-scroll-menu>
```

## Active item with v-model

```html
<a-scroll-menu
  v-model="activeId"
  container="#scroll_menu_model"
  scroll-container="#scroll_menu_model"
  selector="h4"
></a-scroll-menu>
```

## Custom item with the slot item

```html
<a-scroll-menu
  container="#scroll_menu_slot"
  scroll-container="#scroll_menu_slot"
  selector="h4"
>
  <template v-slot:item="{ item, isActive, onClick }">
    <a :href="`#${ item.id }`" @click="onClick">{{ item.label }}</a>
  </template>
</a-scroll-menu>
```

## Divider

A divider separates groups of items. With **selector-divider** the elements of the page become dividers, in **items** an item **{ divider: true }** is a divider. Dividers at the start, at the end and twice in a row are not shown.

*props: `selector-divider`, `items`*

```html
<div
  id="scroll_menu_divider"
  style="height: 14rem; overflow: auto; position: relative;"
>
  <h4 id="scroll_menu_divider_1">Section 1</h4>
  <p>…</p>
  <h4 id="scroll_menu_divider_2">Section 2</h4>
  <p>…</p>
  <hr>
  <h4 id="scroll_menu_divider_3">Props</h4>
  <p>…</p>
  <h4 id="scroll_menu_divider_4">Events</h4>
  <p>…</p>
</div>
<a-scroll-menu
  container="#scroll_menu_divider"
  scroll-container="#scroll_menu_divider"
  selector="h4"
  selector-divider="hr"
></a-scroll-menu>

<a-scroll-menu
  :items="items"
  container="#scroll_menu_divider"
  scroll-container="#scroll_menu_divider"
  title="items"
></a-scroll-menu>
```

```js
import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuDivider",
  components: {
    AScrollMenu,
  },
  setup() {
    const items = [
      { id: "scroll_menu_divider_1", label: "Section 1" },
      { id: "scroll_menu_divider_2", label: "Section 2" },
      { divider: true },
      { id: "scroll_menu_divider_3", label: "Props" },
      { id: "scroll_menu_divider_4", label: "Events" },
    ];

    return {
      items,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| aria-label | String | _A_SCROLL_MENU_ARIA_LABEL_ |  | Accessible name of the **nav** element. Can be a translation placeholder. |
| container | String / Object | #main |  | Selector or element whose headings are collected. |
| debounce | Number | 100 |  | Delay in milliseconds before the headings are collected again after the DOM has changed. |
| is-focus-after-click | Boolean | true |  | Moves the focus to the target heading after a click. |
| is-hash-update | Boolean | true |  | Updates the URL hash after a click. It is skipped when a hash router is used. |
| items | Array |  |  | Manual list of items **{ id, label, level }**. An item **{ divider: true }** is a divider. If set, headings are not collected. |
| min-items | Number | 2 |  | Minimum number of items. With fewer items the menu is not rendered. |
| model-value | String |  |  | The **id** of the active item. Use it with **v-model**. |
| offset | Number | 0 |  | Distance in pixels from the top of the scroll area, for example the height of a fixed header. |
| scroll-behavior | String | smooth |  | Scroll behavior after a click: **smooth** or **auto**. Reduced motion is respected. |
| scroll-container | String / Object |  |  | Selector or element that scrolls. By default the window is used. |
| selector | String | h2, h3 |  | CSS selector of the headings that become items. |
| selector-divider | String |  |  | CSS selector of the elements in the container that become a divider in the menu, e.g. **hr**. |
| title | String | _A_SCROLL_MENU_TITLE_ |  | Title above the list. Can be a translation placeholder. |

## Events

| name | type | description |
| --- | --- | --- |
| click | Function | Is emitted after a click on an item. Call **preventDefault** to cancel the scrolling. |
| itemsChange | Function | Is emitted when the list of items has changed. |
| update:modelValue | Function | Is emitted when the active item has changed. |

## Slots

| name | description |
| --- | --- |
| item | Content of an item. Receives **item**, **isActive** and **onClick**. |
| title | Replaces the title above the list. |

## Exposes

| name | type | description |
| --- | --- | --- |
| activeId | Object | Ref with the **id** of the active item. |
| refresh | Function | Collects the headings again. |
| scrollTo | Function | Scrolls to the item with the given **id**. |

## Translations

| key | en |
| --- | --- |
| `_A_SCROLL_MENU_ARIA_LABEL_` | On this page |
| `_A_SCROLL_MENU_TITLE_` | On this page |
