# AGet (Value from data)

The **AGet** component shows a value from an object or an array by a path, like **get** of Lodash. Without a value it shows the default value. A filter from the library can format the value. All filters of the library can be used (the menu **Functions → Filters**), for example [filterBoolean](../functions/filter-boolean.md), [filterFileSize](../functions/filter-file-size.md), [filterDate](../functions/filter-date.md), [filterCurrency](../functions/filter-currency.md). One filter or several filters one after another. The result is inserted as safe **HTML**.

## Basic usage

**key-label** is the path to the value inside **data**.

*props: `data`, `key-label`*

```html
<a-get
  :data="user"
  key-label="name"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetBasic",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};
```

## Path as a string or an array

The path can be a string with dots and indexes or an array of keys.

*props: `key-label`*

```html
<a-get :data="user" key-label="tags[1]"></a-get>
<a-get :data="user" :key-label="['tags', 0]"></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetPath",
  components: {
    AGet,
  },
  setup() {
    const user = { tags: ["vue", "docs"] };

    return {
      user,
    };
  },
};
```

## Default value

The value **email** does not exist, so the default value is shown.

*props: `default-value`*

```html
<a-get
  :data="user"
  key-label="email"
  default-value="—"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetDefaultValue",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};
```

## Replace values with the default

The empty string and **0** are replaced with the default value.

*props: `replaced-with-default`*

```html
<a-get
  :data="user"
  key-label="phone"
  default-value="—"
  :replaced-with-default="['', 0]"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetReplacedWithDefault",
  components: {
    AGet,
  },
  setup() {
    const user = { phone: "" };

    return {
      user,
    };
  },
};
```

## Filter

A filter formats the value. The parameters of the filter are passed with **filter-parameters**.

*props: `filter`, `filter-parameters`*

```html
<a-get
  :data="user"
  key-label="size"
  filter="fileSize"
  :filter-parameters="{ units: 'mb' }"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilter",
  components: {
    AGet,
  },
  setup() {
    const user = { size: 3145728 };

    return {
      user,
    };
  },
};
```

## Boolean filter

The filter [filterBoolean](../functions/filter-boolean.md) turns a boolean value into a text. The texts can be changed with **trueValue** and **falseValue**.

*props: `filter`, `filter-parameters`*

```html
<a-get
  :data="user"
  key-label="isActive"
  filter="boolean"
></a-get>
<a-get
  :data="user"
  key-label="isArchived"
  filter="boolean"
  :filter-parameters="{ trueValue: 'archived', falseValue: 'active' }"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilterBoolean",
  components: {
    AGet,
  },
  setup() {
    const user = { isActive: true, isArchived: false };

    return {
      user,
    };
  },
};
```

## Several filters

**filter** can be an array. The filters are applied one after another. The parameters are an array in the same order (**filter-parameters**) or an object **{ name, parameters }** in the array.

*props: `filter`, `filter-parameters`*

```html
<a-get
  :data="user"
  key-label="title"
  :filter="['upperCase', 'limitTo']"
  :filter-parameters="[undefined, { limit: 10 }]"
></a-get>
<a-get
  :data="user"
  key-label="title"
  :filter="[{ name: 'titleCase' }, { name: 'limitTo', parameters: { limit: 12 } }]"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilterMultiple",
  components: {
    AGet,
  },
  setup() {
    const user = { title: "aloha vue components" };

    return {
      user,
    };
  },
};
```

## HTML tag

The **HTML** tag of the element.

*props: `tag`*

```html
<a-get
  tag="strong"
  :data="user"
  key-label="name"
></a-get>
```

```js
import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetTag",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| data | String / Number / Boolean / Array / Object / Date / Function / Symbol |  |  | The object or array in which the value is searched. |
| default-value | String / Number / Boolean / Array / Object / Date / Function / Symbol |  |  | Is shown when the value is **null** or **undefined**. |
| filter | String / Array |  |  | The name of a filter or an array of filters, without the prefix, for example **fileSize** for **filterFileSize**. |
| filter-parameters | Object / String / Number / Boolean / Array |  |  | The parameters that are passed to the filter. |
| key-label | String / Array |  | yes | The path to the value, for example **a[0].b.c** or **['a', 0, 'b']**. |
| replaced-with-default | String / Number / Boolean / Array / Object / Date / Function / Symbol |  |  | A value or an array of values that are replaced with the default value, for example an empty string. |
| tag | String | span |  | The **HTML** tag of the element. |
