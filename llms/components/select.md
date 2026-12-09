# ASelect (Select)

ASelect is a component that allows users to make one or more choices from a predefined list of options.

The field is a `role="combobox"` with `aria-controls` to the `role="listbox"`; in the listbox are only the options (and groups), the search and "Select all" are above it. Keyboard: Enter, Space or ArrowDown open the list, the arrows go round, Home and End go to the first and last option, a letter to the next option that starts with it, Escape closes and gives the focus back to the field. The search tells a screen reader how many options it found. With `type="multiselect"` the list has `aria-multiselectable="true"`.

## Basic usage

*props: `model-value`, `data`, `key-id`, `key-label`, `label`, `type`*

```html
<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  label="Aloha"
  type="select"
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
  name: "PageSelectBasic",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Label position

**label-position** sets where the label is shown: `"float"` – inside the empty field, it moves to the border on focus or with a value; `"inset"` – always inside the field, small above the value; `"top"` – above the field. The default for all form elements is set with **AFormPlugin** (`labelPosition`). **is-label-float** still works, but is deprecated.

*props: `label-position`*

```html
<a-select
  v-model="model"
  label="label-position: float"
  label-position="float"
  :data="data"
  key-id="id"
  key-label="label"
></a-select>
<a-select
  v-model="model"
  label="label-position: inset"
  label-position="inset"
  :data="data"
  key-id="id"
  key-label="label"
></a-select>
<a-select
  v-model="model"
  label="label-position: top"
  label-position="top"
  :data="data"
  key-id="id"
  key-label="label"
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
  name: "PageSelectLabelPosition",
  components: {
    ASelect,
  },
  setup() {
    const model = ref("1");
    const data = [
      {
        id: "1",
        label: "Aloha",
      },
      {
        id: "2",
        label: "Hola",
      },
    ];

    return {
      data,
      model,
    };
  },
};
```

## Using **label-description**

This example shows how to use **label-description** to add additional description to the component label. This allows providing the user with more detailed information about the purpose of the field.

*props: `label-description`*

```html
<a-select
  v-model="model"
  :data="data"
  label-position="top"
  key-id="id"
  key-label="label"
  label="Select"
  label-description="Aloha"
  type="select"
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
  name: "PageSelectLabelDescription",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Error icon

This example shows how to display a custom error icon when the component has validation errors. If the component has an input field, the icon is shown inside it; otherwise, it is displayed next to the control. The icon is rendered only if both **errors** and **error-icon** are provided.

*props: `errors`, `error-icon`*

```html
<a-select
  v-model="model"
  :data="data"
  :error-icon="errorIcon"
  errors="Aloha"
  key-id="id"
  key-label="label"
  label="Select"
  type="select"
></a-select>
```

```js
import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectErrorIcon",
  components: {
    ASelect,
  },
  setup() {
    const model = ref(undefined);
    const errorIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"/></svg>";
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
    ];

    return {
      data,
      errorIcon,
      model,
    };
  },
};
```

## Grouping

Select options in a dropdown can be customized by grouping them by one or multiple keys. This can be useful for cases where one choice overrides all others, like a "None of the above" or "Select All" option.

*props: `key-group`*

```html
<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  :key-group="['alohaBR', 'aloha']"
  label="Aloha"
  type="select"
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
  name: "PageSelectGroup",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Search

Select options values can be filtered based on the search query. This is useful for components with a long list of options, makeing it easier for users for find and choose the needed option. A screen reader hears how many options the search found ("Results: 3" / "No results"); Enter in the search field does not submit the form around.

*props: `search`*

```html
<a-select
  v-model="model"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search="true"
  :search-in-group="true"
  key-id="id"
  key-label="label"
  label="Aloha group"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  :data="data"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha"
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
  name: "PageSelectSearch",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Multiple selection with removable values

The selected values are buttons next to the field: they can be reached with Tab, and their name says which value is removed ("Remove Berlin"). The field itself tells a screen reader how many values are selected.

*props: `type`, `is-selection-closeable`, `is-select-all`, `is-deselect-all`, `search`*

```html
<a-select
  v-model="model"
  :data="data"
  :is-select-all="true"
  :is-deselect-all="true"
  :search="true"
  label="_A_SELECT_EXAMPLE_CITIES_"
  type="multiselect"
/>
<div class="a_mt_2">model: {{ model }}</div>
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
    const data = [
      { value: "berlin", label: "Berlin" },
      { value: "hamburg", label: "Hamburg" },
      { value: "munich", label: "München" },
      { value: "cologne", label: "Köln" },
      { value: "frankfurt", label: "Frankfurt" },
    ];
    const model = ref(["berlin", "cologne"]);

    return {
      data,
      model,
    };
  },
};
```

## Search in **HTML** text

This example demonstrates how to use the `search-text-in-html` prop to perform a search only on the visible text from the **HTML**, ignoring **HTML** tags.

*props: `search`, `search-text-in-html`, `key-title`, `key-title-callback`*

```html
<a-select
  v-model="model1"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search-in-group="true"
  :search-text-in-html="true"
  :search="true"
  key-id="id"
  key-label="label"
  key-title="title"
  label="Aloha group 1"
  type="multiselect"
></a-select>
<a-select
  v-model="model1"
  :data="data"
  :key-title-callback="keyTitleCallback"
  :search-text-in-html="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha 1"
  type="multiselect"
></a-select>
<div>model1: {{ model1 }}</div>
<a-select
  v-model="model2"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search-in-group="true"
  :search-text-in-html="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  key-title="title"
  label="Aloha group 2"
  type="select"
></a-select>
<a-select
  v-model="model2"
  :data="data"
  :key-title-callback="keyTitleCallback"
  :search-text-in-html="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha 2"
  type="select"
></a-select>
<div>model2: {{ model2 }}</div>
```

```js
import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectSearchTextInHtml",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "<span>Aloha</span> <strong>1</strong>",
        title: "Aloha 1",
        id: "aloha_0",
        aloha: "",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>2</strong>",
        title: "Aloha 2",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>3</strong>",
        title: "Aloha 3",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>4</strong>",
        title: "Aloha 4",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>5</strong>",
        title: "Aloha 5",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>6</strong>",
        title: "Aloha 6",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>7</strong>",
        title: "Aloha 7",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>8</strong>",
        title: "Aloha 8",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>9</strong>",
        title: "Aloha 9",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
    ];
    const model1 = ref(["aloha_7"]);
    const model2 = ref("aloha_7");

    const keyTitleCallback = ({ item }) => {
      return `--${ item.title }--`;
    };

    return {
      data,
      keyTitleCallback,
      model1,
      model2,
    };
  },
};
```

## Selected options first

With **show-selected-first**, selected options are displayed directly below the search and action buttons. They keep their groups when grouping is enabled, are separated from the remaining options by one divider, and are not duplicated in the main list.

*props: `show-selected-first`*

```html
<a-select
  v-model="modelSelect"
  :data="data"
  key-id="id"
  key-label="label"
  label="Select"
  :search="true"
  :show-selected-first="true"
  type="select"
></a-select>

<a-select
  v-model="modelMultiselect"
  :data="data"
  key-id="id"
  key-label="label"
  label="Multiselect"
  :is-deselect-all="true"
  :is-select-all="true"
  :search="true"
  :show-selected-first="true"
  type="multiselect"
></a-select>

<a-select
  v-model="modelSelectGrouped"
  :data="data"
  key-group="group"
  key-id="id"
  key-label="label"
  label="Select grouped"
  :search="true"
  :show-selected-first="true"
  type="select"
></a-select>

<a-select
  v-model="modelMultiselectGrouped"
  :data="data"
  key-group="group"
  key-id="id"
  key-label="label"
  label="Multiselect grouped"
  :is-deselect-all="true"
  :is-select-all="true"
  :search="true"
  :show-selected-first="true"
  type="multiselect"
></a-select>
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
    const data = [
      { id: 1, label: "Apple", group: "Fruit" },
      { id: 2, label: "Banana", group: "Fruit" },
      { id: 3, label: "Cherry", group: "Fruit" },
      { id: 4, label: "Orange", group: "Fruit" },
      { id: 5, label: "Carrot", group: "Vegetables" },
      { id: 6, label: "Tomato", group: "Vegetables" },
      { id: 7, label: "Broccoli", group: "Vegetables" },
      { id: 8, label: "Cucumber", group: "Vegetables" },
      { id: 9, label: "Milk", group: "Dairy" },
      { id: 10, label: "Cheese", group: "Dairy" },
      { id: 11, label: "Yogurt", group: "Dairy" },
      { id: 12, label: "Butter", group: "Dairy" },
      { id: 13, label: "Bread", group: "Bakery" },
      { id: 14, label: "Croissant", group: "Bakery" },
      { id: 15, label: "Baguette", group: "Bakery" },
      { id: 16, label: "Pretzel", group: "Bakery" },
    ];
    const modelSelect = ref(2);
    const modelMultiselect = ref([2, 6, 10, 14]);
    const modelSelectGrouped = ref(7);
    const modelMultiselectGrouped = ref([1, 5, 9, 13]);

    return {
      data,
      modelMultiselect,
      modelMultiselectGrouped,
      modelSelect,
      modelSelectGrouped,
    };
  },
};
```

## Virtual list (1,000,000 options)

With **is-virtual** only the options near the visible area are rendered, so the list stays fast with a huge number of options. The native scrollbar is kept. Every option has **aria-posinset** and **aria-setsize**, so a screen reader announces the position and the total count ("3 of 1000000"). The keyboard works on all options, not only on the rendered ones: arrows, Home, End, PageUp, PageDown and a letter to jump to the next option. The search status tells the count of the found options. Groups (**key-group**, also nested) work too: the header of a group is a row of the list, every option tells its groups to the screen reader. Limitation: all options and headers have the same height.

*props: `is-virtual`, `virtual-item-size`, `virtual-min-items`, `virtual-overscan`*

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
  name: "PageSelectVirtual",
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

## Disabling by key

Select option values in a dropdown can be disabled based on the object key for each option.

*props: `key-disabled`*

```html
<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  :key-group="['alohaBR', 'aloha']"
  key-disabled="disabled"
  label="Aloha group"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  class="a_mt_3"
  :data="data"
  key-id="id"
  key-label="label"
  key-disabled="disabled"
  label="Aloha"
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
  name: "PageSelectKeyDisabled",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
        disabled: true,
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
        disabled: true,
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
        disabled: true,
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
        disabled: true,
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Internationalization

Translations of labels are supported for dropdown options. Search is also supported with localized, translated options.

*props: `translate-data`*

```html
<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  label="Aloha"
  :search="true"
  :translate-data="true"
  type="select"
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
  name: "PageSelectTranslateData",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "_A_SELECT_ELEMENT_0_",
        id: "aloha_0",
      },
      {
        label: "_A_SELECT_ELEMENT_1_",
        id: "aloha_1",
      },
      {
        label: "_A_SELECT_ELEMENT_2_",
        id: "aloha_2",
      },
      {
        label: "_A_SELECT_ELEMENT_3_",
        id: "aloha_3",
      },
      {
        label: "_A_SELECT_ELEMENT_4_",
        id: "aloha_4",
      },
      {
        label: "_A_SELECT_ELEMENT_5_",
        id: "aloha_5",
      },
      {
        label: "_A_SELECT_ELEMENT_6_",
        id: "aloha_6",
      },
      {
        label: "_A_SELECT_ELEMENT_7_",
        id: "aloha_7",
      },
      {
        label: "_A_SELECT_ELEMENT_8_",
        id: "aloha_8",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Extra data

This example demonstrates how to use **data-extra** in the component. The first example passes extra data as an array of arrays. The second passes an array of objects and groups it with **key-group**, using the same grouping mechanism as **data**.

*props: `data-extra`, `key-group`*

```html
<a-select
  v-model="model1"
  :data="data"
  :data-extra="dataExtraArrayOfArrays"
  key-id="id"
  key-label="label"
  label="Data extra (Array of Arrays)"
  :search="true"
></a-select>
<div>model1: {{ model1 }}</div>
<a-select
  v-model="model2"
  class="a_mt_3"
  :data="data"
  :data-extra="dataExtraArrayOfObjects"
  key-id="id"
  key-label="label"
  key-group="group"
  label="Grouped data extra (Array of Objects)"
  :search="true"
></a-select>
<div>model2: {{ model2 }}</div>
```

```js
import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectDataExtra",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const dataExtraArrayOfArrays = [
      ["extra_id_1", "Extra 1"],
      ["extra_id_2", "Extra 2"],
    ];
    const dataExtraArrayOfObjects = [
      {
        label: "Extra 1",
        id: "extra_id_1",
        group: "Recommended",
      },
      {
        label: "Extra 2",
        id: "extra_id_2",
        group: "Other",
      },
      {
        label: "Extra 3",
        id: "extra_id_3",
        group: "Other",
      },
    ];
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      data,
      dataExtraArrayOfArrays,
      dataExtraArrayOfObjects,
      model1,
      model2,
    };
  },
};
```

## Exclusive option

An exclusive option can be defines as a special choice that, when selected, prevents the selection of any other options or deselects all previously chosen options.

*props: `exclusive-option-label`, `exclusive-option-value`, `is-exclusive-option-enabled`*

```html
<a-select
  v-model="model"
  :data="data"
  :exclusive-option-label="exclusiveOptionLabel"
  :exclusive-option-value="exclusiveOptionValue"
  :is-exclusive-option-enabled="true"
  key-id="id"
  key-label="label"
  label="Aloha 1"
  type="multiselect"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  :data="data"
  :exclusive-option-label="exclusiveOptionLabel"
  :exclusive-option-value="exclusiveOptionValue"
  :is-deselect-all="true"
  :is-exclusive-option-enabled="true"
  :is-select-all="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha 2"
  type="multiselect"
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
  name: "PageSelectExclusiveOption",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
    ];
    const exclusiveOptionLabel = '_A_SELECT_EXCLUSIVE_';    
    const exclusiveOptionValue = 'aloha_exclusive';
    const model = ref(undefined);

    return {
      codeHtml,
      codeJs,
      data,
      exclusiveOptionLabel,
      exclusiveOptionValue,
      model,
    };
  },
};
```

## **Readonly** display mode

In this example, the component is used in **readonly** mode, where the value is displayed as text and cannot be modified by the user.

*props: `readonly`, `readonly-default`*

```html
<a-select
  :model-value="model1"
  :data="data"
  :readonly="true"
  key-id="id"
  key-label="label"
  label="Select 1"
  type="select"
></a-select>
<a-select
  :model-value="model2"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Select 2"
  type="multiselect"
></a-select>
<a-select
  :model-value="model3"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Select 3"
  type="select"
></a-select>
<a-select
  :model-value="model3"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Select 4"
  type="multiselect"
></a-select>
<a-select
  :model-value="model3"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  key-id="id"
  key-label="label"
  label="Select 5"
  readonly-default="-"
  type="select"
></a-select>
```

```js
import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectReadonly",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
      },
    ];
    const model1 = ref("aloha_7");
    const model2 = ref(["aloha_6", "aloha_7"]);
    const model3 = ref(undefined);

    return {
      data,
      model1,
      model2,
      model3,
    };
  },
};
```

## One item per group

With `mode="one_per_group"` and `key-group` a multiselect allows only one item of each group: choosing an item deselects the other item of its group.

*props: `mode='one_per_group'`*

```html
<a-select
  v-model="model"
  :data="data"
  :translate-data="true"
  key-group="group"
  key-id="id"
  key-label="label"
  label="Aloha"
  mode="one_per_group"
  type="multiselect"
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
  name: "PageSelectModeOnePerGroup",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "_TXT_POSITIVE_",
        id: "koeln_true",
        group: "Köln",
      },
      {
        label: "_TXT_NEGATIVE_",
        id: "koeln_false",
        group: "Köln",
      },
      {
        label: "_TXT_NEUTRAL_",
        id: "koeln_null",
        group: "Köln",
      },
      {
        label: "_TXT_POSITIVE_",
        id: "bonn_true",
        group: "Bonn",
      },
      {
        label: "_TXT_NEGATIVE_",
        id: "bonn_false",
        group: "Bonn",
      },
      {
        label: "_TXT_NEUTRAL_",
        id: "bonn_null",
        group: "Bonn",
      },
      {
        label: "_TXT_POSITIVE_",
        id: "duesseldorf_true",
        group: "Düsseldorf",
      },
      {
        label: "_TXT_NEGATIVE_",
        id: "duesseldorf_false",
        group: "Düsseldorf",
      },
      {
        label: "_TXT_NEUTRAL_",
        id: "duesseldorf_null",
        group: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Selected value not found

If the model contains a value that is not in `data`, the text `label-not-found` is shown instead (with `show-not-found`).

*props: `labelNotFound`*

```html
<a-select
  v-model="model"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search="true"
  :search-in-group="true"
  key-id="id"
  key-label="label"
  label="Aloha group"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  :data="data"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha"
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
  name: "PageSelectLabelNotFound",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};
```

## Retrieve from local JSON

Loads the base list and retrieve candidates from local JSON files without a backend. Missing selected values are fetched through the retrieve callback and marked as invalid entries when they are not present in the base list.

```html
<a-select
  v-model="model1"
  :show-not-found="true"
  key-id="id"
  key-label="label"
  label="Select with retrieve"
  label-not-found="_A_SELECT_LABEL_NOT_FOUND_"
  type="select"
  :url="url"
  :url-retrieve="urlRetrieve"
/>
<div>model1: {{ model1 }}</div>

<a-select
  v-model="model2"
  :show-not-found="true"
  key-id="id"
  key-label="label"
  label="Multiselect with retrieve"
  label-not-found="_A_SELECT_LABEL_NOT_FOUND_"
  type="multiselect"
  :url="url"
  :url-retrieve="urlRetrieve"
/>
<div>model2: {{ model2 }}</div>
```

```js
import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectRetrieve",
  components: {
    ASelect,
  },
  setup() {
    const model1 = ref("aloha_10");
    const model2 = ref(["aloha_2", "aloha_10", "aloha_11", "aloha_998", "aloha_999"]);
    const url = `${ import.meta.env.BASE_URL }assets/mock/select-base.json`;
    const urlRetrieve = `${ import.meta.env.BASE_URL }assets/mock/select-retrieve.json`;

    return {
      model1,
      model2,
      url,
      urlRetrieve,
    };
  },
};

/*
app.use(ADataRetrievePlugin, {
  callbacks: {
    retrieve: async ({ modelArray = [], url = "" }) => {
      const response = await fetch(url);
      const data = await response.json();

      return data.filter(item => modelArray.includes(item.id));
    },
  },
});
*/
```

## URL template

The value of `file` replaces `{{ file }}` in `url`. Choose another data source to reload the options and clear the selection. The examples load existing local JSON files.

*props: `url`, `url-template-data`*

```html
<a-select
  v-model="templateDataBasic.file"
  :data="sources"
  :translate-data="true"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_SOURCE_"
  type="select"
/>
<a-select
  v-model="modelBasic"
  :url="urlBasic"
  :url-template-data="templateDataBasic"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_OPTIONS_"
  type="select"
/>
<div class="a_mt_3">model: {{ modelBasic }}</div>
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
    const sources = [
      { id: "base", label: "_A_UI_URL_TEMPLATE_SOURCE_FIRST_" },
      { id: "retrieve", label: "_A_UI_URL_TEMPLATE_SOURCE_SECOND_" },
    ];
    const modelBasic = ref(undefined);
    const templateDataBasic = ref({ file: "base" });
    const urlBasic = `${ import.meta.env.BASE_URL }assets/mock/select-{{ file }}.json`;

    return {
      modelBasic,
      sources,
      templateDataBasic,
      urlBasic,
    };
  },
};
```

## Nested paths and reactive data

A placeholder such as `{{ source.file }}` supports nested object paths. Changing the data source changes the resolved URL, reloads the options and clears the selection. Select an option, then edit the note: it is not used in the URL, so the URL watcher does not run, no new request is sent and the selection is preserved. Replacing `urlTemplateData` with another object that produces the same URL has the same effect.

*props: `url`, `url-template-data`*

```html
<a-select
  v-model="templateDataReactive.source.file"
  :data="sources"
  :translate-data="true"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_SOURCE_"
  type="select"
/>
<a-input
  v-model="templateDataReactive.note"
  class="a_mt_3"
  label="_A_UI_URL_TEMPLATE_NOTE_"
/>
<a-select
  v-model="modelReactive"
  :url="urlReactive"
  :url-template-data="templateDataReactive"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_OPTIONS_"
  type="select"
/>
<div class="a_mt_3">model: {{ modelReactive }}</div>
```

```js
import {
  ref,
} from "vue";

import {
  AInput,
  ASelect,
} from "aloha-vue";

export default {
  components: {
    AInput,
    ASelect,
  },
  setup() {
    const sources = [
      { id: "base", label: "_A_UI_URL_TEMPLATE_SOURCE_FIRST_" },
      { id: "retrieve", label: "_A_UI_URL_TEMPLATE_SOURCE_SECOND_" },
    ];
    const modelReactive = ref(undefined);
    const templateDataReactive = ref({ source: { file: "base" }, note: "" });
    const urlReactive = `${ import.meta.env.BASE_URL }assets/mock/select-{{ source.file }}.json`;

    return {
      modelReactive,
      sources,
      templateDataReactive,
      urlReactive,
    };
  },
};
```

## Hiding content without a translation

These independent flags hide only optional help and label descriptions. The field, its label and validation errors stay visible. Hidden explanations are removed from aria-describedby. The flags also apply to help in readonly views.

*props: `hide-help-text-without-translation`, `hide-label-description-without-translation`*

```html
<a-select
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_AVAILABLE_"
  label-description="_DOCS_TRANSLATION_AVAILABLE_"
  hide-help-text-without-translation
  hide-label-description-without-translation
/>
<a-select
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_MISSING_"
  label-description="_DOCS_TRANSLATION_MISSING_"
  hide-help-text-without-translation
  hide-label-description-without-translation
/>
<a-select
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_EMPTY_"
  label-description="_DOCS_TRANSLATION_EMPTY_"
  hide-help-text-without-translation
  hide-label-description-without-translation
/>
```

```js
import { updateI18nForLanguage } from "aloha-vue";

updateI18nForLanguage({
  language: "en",
  i18n: {
    _DOCS_TRANSLATION_AVAILABLE_: "This translation exists.",
    _DOCS_TRANSLATION_EMPTY_: "",
    // _DOCS_TRANSLATION_MISSING_ is deliberately absent.
  },
});
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| floating-flip | Object | () => ({ use: true }) |  | Options of **flip()** of **floating-ui**: the popup goes to the other side when there is not enough space. **{ use: false }** switches it off. |
| floating-offset | Number / Object | 0 |  | Distance in px between the popup and its element (**offset()** of **floating-ui**): a number or an object **{ mainAxis, crossAxis, alignmentAxis }**, e.g. **{ crossAxis: 20 }** moves the popup along the element. |
| floating-shift | Object | () => ({ use: true, limiter: true }) |  | Options of **shift()** of **floating-ui**: the popup moves into the view. **limiter: true** uses **limitShift()**, **{ use: false }** switches it off. |
| hide-help-text-without-translation | Boolean | false |  | Hides help-text when its translation is missing, null or empty and removes its aria-describedby reference. Does not hide the field. Default: false. |
| hide-label-description-without-translation | Boolean | false |  | Hides label-description when its translation is missing, null or empty and removes its aria-describedby reference. Does not hide the label or field. Default: false. |
| always-translate | Boolean |  |  | Forces translation regardless of the `is-translate` flag. |
| api-save-id | String |  |  | A unique identifier for saving data retrieved from the **API**. This can be useful for caching or reusing data within a session. |
| autocomplete | String |  |  | Specifies whether the field should support autocomplete, similar to the **autocomplete** attribute in **HTML**. |
| button-class | String |  |  | Additional CSS class of the button that opens the list. |
| button-class-default | String / Object | a_form_control a_select_toggle |  | Default CSS classes of the button that opens the list. Replace them to change the look completely. |
| caret-icon | String / Object | ChevronDown |  | Icon next to the button that opens the list. The default is a downward arrow. |
| change | Function | () => {} |  | Function called when the model changes. It accepts the new model value and additional parameters for processing the change. |
| class | String / Object |  |  | CSS class or class object of the outer container of the component. |
| class-menu-search | String / Object | a_select_menu_with_search |  | CSS class of the list when it has a search field (search, search-outside or search-api). |
| count-multiselect | Number | 4 |  | Multiselect: how many selected items are shown in the button. The others are summarized as "+N more". |
| data | Array |  |  | An array of data used to generate the items. |
| data-extra | Array | () => [] |  | An additional array of items not included in the main data array. Its items support the same grouping configuration as **data** through **key-group** and the related group props. |
| dependencies | Array / Object |  |  | Specifies dependencies that may affect the visibility or behavior of the component based on the values of other elements. |
| deselectable | Boolean | true |  | Select: the selected item can be deselected by clicking it again. |
| disabled | Boolean |  |  | Determines whether the component is disabled. If set to **true**, the component becomes inactive and the user cannot interact with it. |
| error-icon | String / Object |  |  | Specifies the icon displayed when the component has validation errors. If the component has an input field, the icon is shown inside it; otherwise, it is displayed next to the control. The icon is shown only when **errors** is present. |
| errors | String / Array |  |  | Contains text or an array of errors that should be displayed to the user. If there are errors, they are displayed below the component. |
| errors-class | String / Object |  |  | Additional CSS class of the error text. |
| exceeded-items-deletable | Boolean | true |  | Multiselect: shows a button that removes the selected items beyond count-multiselect. |
| exclude-render-attributes | Array | () => [] |  | Array of attributes that should not be rendered for this component. Useful for excluding unnecessary attributes from the final **DOM**. |
| exclusive-option-label | String | _A_SELECT_EXCLUSIVE_ |  | Multiselect: label of the exclusive option (text or translation key). |
| exclusive-option-value | String / Number / Boolean | _exclusive_ |  | Multiselect: value of the exclusive option in the model. |
| extra | Object |  |  | An object that contains variables for substitution in the translation template. It is used for dynamically replacing values in translation strings. For example, if the translation string has placeholders like **"_WELCOME_{{foo}}_{{bar}}_"**, which is translated as **"Welcome {{ foo }}: {{ bar }}"**, you can pass an object like **{ foo: "abc", bar: "123" }**, and the result will be the translation **"Welcome abc: 123"**. |
| has-caret | Boolean | true |  | Shows the icon next to the button that opens the list. |
| help-text | String |  |  | Help text displayed below the component. Provides the user with additional information or instruction. |
| html-id | String |  |  | Sets the **HTML ID** of the element. Can be used to uniquely identify the component on the page. |
| id | String / Number | () => uniqueId("a_ui_") |  | The identifier of the component, which can be used to track or refer to the component in the code. |
| id-prefix | String |  |  | Prefix for the component's **ID**. Used to create a unique identifier based on the specified prefix. |
| in-body | Boolean | true |  | The list is rendered in the container popper-container-id at the end of the body, otherwise directly after the button. |
| is-close-by-button-invisible-in-viewport | Boolean | true |  | The popup closes when the button / the field is scrolled out of the view (the window or a parent that scrolls). A popup that covers the field on a small screen or is higher than the window stays open. |
| is-close-by-click | Boolean |  |  | Closes the list after an item is chosen. By default: yes for select, no for multiselect. |
| is-data-simple-array | Boolean | false |  | Determines whether the data array is a simple array of values. If set to **true**, each element of the array will be treated as a simple value without keys. |
| is-virtual | Boolean | false |  | Renders only the options near the visible area (virtual list). Useful for thousands of options. Works also with groups (key-group). |
| virtual-item-size | Number |  |  | Height of one option in px. By default it is measured from the first rendered option. |
| virtual-min-items | Number | 100 |  | The virtual list is used only if the list has at least this count of options. |
| virtual-overscan | Number | 5 |  | Count of additional options that are rendered above and below the visible area. |
| is-deselect-all | Boolean | false |  | Display the button. Clicking it will deselect all items in the list. |
| is-exclusive-option-enabled | Boolean | false |  | Multiselect: adds an exclusive option at the top of the list. When it is selected, the model contains only this value and the other options are disabled. Only with type="multiselect". |
| is-hide | Boolean |  |  | Determines whether the component should be hidden. If set to **true**, the component is not displayed on the page. |
| is-label-float | Boolean |  |  | Deprecated, use label-position. true → "float", false → "top". |
| is-render | Boolean | true |  | Indicates whether the component should be rendered. If set to **false**, the component will not be created in the **DOM**. |
| is-select-all | Boolean | false |  | Display the button. Clicking it will automatically select all items from the list. |
| is-selection-closeable | Boolean | true |  | Multiselect: all selected items are shown in the button. If false, only the count is shown when there are more than count-multiselect. The values are next to the field (not in it), their remove buttons can be reached with Tab. |
| key-disabled | String |  |  | Specifies the key in the data object that determines whether the item will be disabled (unselectable). |
| key-disabled-callback | Function |  |  | A function to determine whether an item should be disabled. Returns `true` to disable a specific item. Accepts an object with item data: `{ item }`. |
| key-group | String / Number / Array |  |  | A key or array of keys used to group data by specific categories. This property allows grouping items into groups. |
| key-group-label-callback | Function |  |  | A callback function that takes two arguments **({ group, item })** and returns the group name. It is used to dynamically determine group names based on the provided data. |
| key-id | String | value |  | The key in the data object that will be used as the identifier for each item. |
| key-label | String | label |  | The key in the data object that specifies the label text for each item. |
| key-label-callback | Function |  |  | A callback function used to generate the label text based on the item data. This allows dynamically creating labels based on complex logic. |
| key-title | String |  |  | The key in the data object that specifies the title for each item. |
| key-title-callback | Function |  |  | A callback function used to generate the title based on the item data. This allows dynamically creating titles based on complex logic. |
| label | String / Number |  |  | Label text displayed next to the component. Typically used to describe the purpose of the input element. |
| label-class | String / Object |  |  | **CSS** class(es) applied to the label. Allows customizing the label's style. |
| label-description | String |  |  | Additional description displayed next to the component label. Helps the user better understand the purpose of the field. |
| label-not-found | String | _A_SELECT_LABEL_NOT_FOUND_ |  | Text shown instead of a selected value that is not in data (with show-not-found). |
| label-position | "float" / "inset" / "top" | "float" |  | Position of the label: "float", "inset" or "top". The default comes from the component plugin or AFormPlugin (labelPosition). |
| label-screen-reader | String |  |  | Label intended for screen readers. Useful for improving accessibility. |
| loading | Boolean | false |  | Indicates whether the item is in a loading state. If set to **true**, the item displays a loading indicator. |
| max-count-multiselect | Number |  |  | Multiselect: maximum number of items that can be selected. |
| menu-width-type | "as_button" / "by_content" | "as_button" |  | Width of the list: "as_button" (as wide as the button) or "by_content" (as wide as its content). |
| merge-data | Boolean | false |  | Determines whether internally loaded data is merged with the **data** prop. Items are merged by their ID; when both sources contain the same ID, the internally loaded item takes precedence. If set to **false**, internally loaded data replaces the **data** prop. |
| mode | "default" / "one_per_group" | "default" |  | "default" or "one_per_group". With "one_per_group" and key-group a multiselect allows only one option per group. |
| model-dependencies | Object | () => ({}) |  | Determines model dependencies that may affect the visibility or behavior of the component. |
| model-undefined | Any | null |  | The value used to reset the model to an undefined state. Useful for clearing the model value. |
| model-value | String / Number / Boolean / Array |  |  | The current model value associated with the component. Used to manage the data displayed in the component. |
| options | Object | () => ({}) |  | Additional data object available within the component, in slots, or custom logic. |
| placeholder | String |  |  | Text in the button when nothing is selected. |
| placement | String | "bottom-end" |  | Position of the list relative to the button. |
| popper-container-id | String | a_select_container |  | ID of the container at the end of the body in which the list is rendered (with in-body). |
| readonly | Boolean |  |  | Enables read-only mode, where the value is displayed as text without the possibility of editing. |
| readonly-default | String |  |  | The default text that is shown if the value is missing in read-only mode. |
| readonly-value-parent-class | String / Object / Array |  |  | CSS class of the value container in readonly mode. |
| required | Boolean | false |  | Indicates whether the component is required. If set to **true**, the component requires user input. |
| search | Boolean | false |  | Determines whether the search feature is supported. If set to **true**, users will be able to search within the group. |
| search-api | Boolean | false |  | Specifies whether item searches will be performed using an **API**. If set to **true**, data will be loaded from the server as the query is entered. |
| search-api-key | String |  |  | The key used to perform the search via **API**. Typically, this is a parameter passed in the server request to filter the data. |
| search-in-group | Boolean |  |  | Enables additional search by group names. |
| search-outside | Boolean | false |  | Determines whether the search will be performed outside the component, for example, via **API** or another external data source. |
| search-text-in-html | Boolean | false |  | If set to `true`, the search will be performed on the text extracted from the rendered **HTML**. This allows searching only visible text shown to the user, ignoring tags and attributes. |
| search-timeout | Number | 0 |  | Specifies the delay time in milliseconds before performing the search. Useful for preventing excessive requests during fast text input by the user. |
| select-menu-class | String / Object |  |  | Additional CSS class of the list. |
| show-not-found | Boolean | true |  | Shows label-not-found for selected values that are not in data. With false such values are not shown. |
| show-selected-first | Boolean | false |  | Displays selected options before the remaining options and removes their duplicates from the main list. Grouping is preserved. |
| skeleton | Boolean / Object | false |  | Shows **ASkeleton** instead of the spinner while loading. `true` for the default skeleton or an object with the props of ASkeleton, e.g. `{ rows: 5 }`. |
| slot-name | String |  |  | The name of the main slot used to insert custom content into the component. |
| sort-order | "asc" / "desc" |  |  | Specifies the sort order of items. Possible values: **asc** (ascending) or **desc** (descending). |
| sort-order-group | "asc" / "desc" |  |  | Specifies the sort order of groups if the items are grouped. Possible values: **asc** (ascending) or **desc** (descending). |
| text-deselect-all | String | _A_SELECT_DESELECT_ALL_ |  | Text of the “Deselect all” button. |
| text-select-all | String | _A_SELECT_SELECT_ALL_ |  | Text of the “Select all” button. |
| translate-data | Boolean | false |  | Indicates whether the data should be translated before display. If set to **true**, text values will be translated according to the current language settings. |
| translate-group | Boolean | false |  | Translates the group labels (key-group) if they are translation keys. |
| type | "select" / "multiselect" | "select" |  | "select" (one value) or "multiselect" (several values, the model is an array). |
| url | String |  |  | URL used to load the component’s options. Supports `{{ path }}` placeholders resolved from `url-template-data`. |
| url-params | Object |  |  | Parameters that will be added to the **URL** request when loading data from the server. These parameters allow filtering or modifying the data retrieved from the **API**. |
| url-retrieve | String |  |  | An optional **URL** used specifically to retrieve already selected values that are missing from the main loaded list. |
| url-retrieve-params | Object |  |  | Optional parameters that will be added only to the retrieve request used for loading missing selected values. |
| url-template-data | Object |  |  | Object with values for `{{ path }}` placeholders in `url`, including nested paths such as `{{ source.file }}`. Uses the same placeholder syntax as translations. Changing these values reloads the options and clears the selection only when the resolved URL changes. Does not affect URLs without placeholders; query parameters are passed separately via `url-params`. |

## Events

| name | type | description |
| --- | --- | --- |
| update:model-value | Function | Event triggered when the component's model value is updated. Used to synchronize data between the component and the parent component. |
| focus | Function | Event triggered when the component gains focus. Useful for tracking user interaction with the element. |
| blur | Function | Event triggered when the component loses focus. Used to validate or save data when the user leaves the field. |
| open | Function | Emitted when the list is opened. |
| on-search-outside | Function | An event triggered when the user performs a search outside the component, for example, via **API** or another external data source. This event allows handling the search result and updating the component data. |
| update-data | Function | An event triggered when the component data is updated. It can be used to perform actions after the data has been changed or updated, such as re-sorting or filtering items. |

## Translations

| key | en |
| --- | --- |
| `_A_SELECT_DESELECT_ALL_` | Deselect all |
| `_A_SELECT_EXCLUSIVE_` | Select only this option |
| `_A_SELECT_GROUP_INVALID_ENTRIES_` | Invalid entries |
| `_A_SELECT_HAS_NOT_ELEMENTS_WITH_SEARCH_` | [No choices] |
| `_A_SELECT_LABEL_NOT_FOUND_` | [Selection not found] |
| `_A_SELECT_MORE_SELECTED_{{count}}_` | + {{count}} selected |
| `_A_SELECT_REMOVE_` | Remove |
| `_A_SELECT_REMOVE_{{label}}_` | Remove {{label}} |
| `_A_SELECT_SEARCH_` | Search |
| `_A_SELECT_SEARCH_NO_RESULTS_` | No results |
| `_A_SELECT_SEARCH_RESULTS_{{count}}_` | Results: {{count}} |
| `_A_SELECT_SELECT_ALL_` | Select all |
| `_A_SELECT_SELECTED_{{count}}_` | {{count}} selected |

## CSS variables (`scss/components/ui/ASelect.scss`)

| name | value | description |
| --- | --- | --- |
| `--a_select_border_radius` |  | Corner radius of the selected items with a remove button (closeable items). |
| `--a_select_min_width` |  | Minimum width of the select field. |
| `--a_select_closeable_item_bg` |  | Background of a selected item with a remove button (closeable items). |
| `--a_select_toggle_padding_right` |  | Right padding of the select field, room for the arrow and the clear button. |
| `--a_select_divider_margin_y` |  | Vertical space around a divider in the dropdown menu. |
| `--a_select_divider_bg` |  | Color of a divider in the dropdown menu. |
| `--a_select_border_radius` |  | Corner radius of the selected items with a remove button (closeable items). |
| `--a_select_menu_max_height` |  | Maximum height of the option list. Longer lists scroll. |
| `--a_select_menu_max_width` |  | Maximum width of the dropdown menu. |
| `--a_select_menu_color` |  | Text color of the dropdown menu. |
| `--a_select_menu_bg` |  | Background of the dropdown menu. |
| `--a_select_menu_border_color` |  | Border color of the dropdown menu. |
| `--a_select_menu_border_radius` |  | Corner radius of the dropdown menu. |
| `--a_select_menu_box_shadow` |  | Shadow of the dropdown menu. |
| `--a_select_menu_padding` |  | Padding of the dropdown menu. |
| `--a_select_menu_link_color` |  | Text color of an option. |
| `--a_select_menu_link_hover_color` |  | Text color of an option on hover. |
| `--a_select_menu_link_hover_bg` |  | Background of an option on hover. |
| `--a_select_menu_link_border_radius` |  | Corner radius of an option. |
| `--a_select_menu_link_disabled_color` |  | Text color of a disabled option. |
| `--a_select_virtual_group_indent` |  | Indent of a nested group header in the virtual list (isVirtual with key-group). |
