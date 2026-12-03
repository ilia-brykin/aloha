# AGroup (Group)

AGroup is a component for displaying and managing grouped form elements or options. It supports labels, help text, errors, grouping, sorting, search, and other settings for flexible data presentation.

## Hiding content without a translation

These independent flags hide only optional help and label descriptions. The field, its label and validation errors stay visible. Hidden explanations are removed from aria-describedby. The flags also apply to help in readonly views.

*props: `hide-help-text-without-translation`*

```html
<a-group
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_AVAILABLE_"
  hide-help-text-without-translation
/>
<a-group
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_MISSING_"
  hide-help-text-without-translation
/>
<a-group
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_EMPTY_"
  hide-help-text-without-translation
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

## Basic usage

*props: `model-value`, `children`*

```html
<a-group
  v-model="model"
  :children="childrenGroup"
></a-group>
<div>model: {{ model }}</div>
```

```js
import {
  ref,
} from "vue";

import { 
  AGroup,
} from "aloha-vue";
    
export default {
  name: "PageGroupBasic",
  components: {
    AGroup,
  },
  setup() {
    const childrenGroup = [
      {
        id: "text1",
        type: "text",
        label: "Input",
        labelClass: "a_column a_column_3 a_column_12_touch a_text_right",
        classColumn: "a_column a_column_5 a_column_12_touch",
      },
    ];
    const model = ref({
      text1: "Aloha",
    });
    
    return {
      childrenGroup,
      model,
    };
  },
};
```
