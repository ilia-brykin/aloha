# Virtual scroll (Virtual scroll)

The virtual scrolling renders only the items near the visible area, so a list or a table with hundreds of thousands of items stays fast. It is switched on with the prop **is-virtual** and starts at **virtual-min-items** items. The same props work in **ASelect**, **ASelectIcon**, **ASelectStyle**, **AMultiselectOrdered**, **ACombobox**, **AInputTags**, **AList** and **ATable**; the mechanism (**VirtualListAPI**) can be used in other components.

Accessibility: the native scrollbar is kept. A screen reader knows how many items there are and which one it is on: the options of **ASelect** and **ACombobox** and the items of **AList** have **aria-posinset** and **aria-setsize**, the table has **aria-rowcount** and its rows have **aria-rowindex**. In **ACombobox** the active option (**aria-activedescendant**) always stays in the page. Limitations: all items have the same height; **ASelect** and **ACombobox** with groups, **AList** with nested lists and **ATable** as a tree or on mobile devices render all items.

## ASelect with 1,000,000 options

With **is-virtual** only the options near the visible area are rendered. The keyboard (arrows, Home, End, PageUp, PageDown, letters) and the search work with all options.

*props: `is-virtual`, `virtual-min-items`*

```html
<a-select
  v-model="model"
  :data="data"
  :is-virtual="true"
  :search="true"
  key-id="id"
  key-label="label"
  label="1 000 000"
></a-select>
<div>model: {{ model }}</div>
```

```js
import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  components: {
    ASelect,
  },
  setup() {
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: `option_${ index }`,
      label: `Option ${ index + 1 }`,
    }));
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## ACombobox with 100,000 suggestions

With **is-virtual** all found suggestions are shown (**max-items** is not used), only the options near the visible area are rendered. The focus stays in the input: the arrows, PageUp, PageDown, Home and End move the active option through all suggestions, Enter takes it.

*props: `is-virtual`, `virtual-min-items`*

```html
<a-combobox
  v-model="model"
  :data="data"
  :is-virtual="true"
  :open-on-focus="true"
  :min-length="0"
  label="100 000"
></a-combobox>
<div>model: {{ model }}</div>
```

```js
import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: `Street ${ index + 1 }`,
    }));
    const model = ref("");

    return {
      data,
      model,
    };
  },
};
```

## AList with 100,000 items

With **virtual-height** the list scrolls inside, the scrolled area can be reached with the Tab key. Only the items near the visible area are rendered, an **ol** keeps its numbers. Without **virtual-height** the page scrolls.

*props: `is-virtual`, `virtual-height`*

```html
<a-list
  :data="data"
  :is-virtual="true"
  :virtual-height="300"
  key-id="id"
  key-label="label"
  tag="ol"
></a-list>
```

```js
import {
  AList,
} from "aloha-vue";

export default {
  components: {
    AList,
  },
  setup() {
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: `Item ${ index + 1 }`,
    }));

    return {
      data,
    };
  },
};
```

## ATable with 1,000,000 rows (own scroll)

With **virtual-height** the table scrolls inside and its header stays at the top. The row height is **virtual-item-size** or the measured height of the first row; the cells of a row are clipped to this height.

*props: `is-virtual`, `virtual-height`, `virtual-item-size`*

```html
<a-table
  id="virtual_scroll_table"
  :columns="columns"
  :data="data"
  :is-virtual="true"
  :virtual-height="400"
  key-id="id"
  label="1 000 000 rows"
></a-table>
```

```js
import {
  ATable,
} from "aloha-vue";

export default {
  components: {
    ATable,
  },
  setup() {
    const columns = [
      { id: "id", label: "ID", keyLabel: "id" },
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "city", label: "City", keyLabel: "city" },
    ];
    const CITIES = ["Köln", "Düsseldorf", "Berlin", "Hamburg", "München"];
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: index + 1,
      name: `Row ${ index + 1 }`,
      city: CITIES[index % CITIES.length],
    }));

    return {
      columns,
      data,
    };
  },
};
```

## ATable with 100,000 rows (the page scrolls)

Without **virtual-height** the page scrolls and the table is as high as all its rows. The rows near the visible area of the window are rendered.

*props: `is-virtual`, `virtual-overscan`*

```html
<a-table
  id="virtual_scroll_table"
  :columns="columns"
  :data="data"
  :is-virtual="true"
  key-id="id"
  label="100 000 rows"
></a-table>
```

```js
import {
  ATable,
} from "aloha-vue";

export default {
  components: {
    ATable,
  },
  setup() {
    const columns = [
      { id: "id", label: "ID", keyLabel: "id" },
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "city", label: "City", keyLabel: "city" },
    ];
    const CITIES = ["Köln", "Düsseldorf", "Berlin", "Hamburg", "München"];
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index + 1,
      name: `Row ${ index + 1 }`,
      city: CITIES[index % CITIES.length],
    }));

    return {
      columns,
      data,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| is-virtual | Boolean | false |  | Switches the virtual scrolling on: only the items near the visible area are rendered. |
| virtual-min-items | Number | 100 |  | The virtual scrolling is used only if there are at least so many items. |
| virtual-item-size | Number |  |  | Height of one item in px. By default it is measured at the first rendered item. |
| virtual-overscan | Number | 5 |  | Count of additional items that are rendered above and below the visible area. |
| virtual-height | Number / String |  |  | ATable and AList: CSS height of the component (number in px or a CSS value). The component scrolls inside. Without it the page scrolls. |
