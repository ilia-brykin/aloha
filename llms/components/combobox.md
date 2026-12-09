# ACombobox (Combobox)

**ACombobox** is a text field with suggestions: the text is free, a suggestion fills it. Unlike **ASelect** the value is the text, not an entry of a list. The suggestions come from the data or from the server.

Accessibility (WAI-ARIA combobox): the input has `role="combobox"` and the focus stays in it, `aria-activedescendant` shows the active suggestion. ArrowDown and ArrowUp move in the list, Alt+ArrowDown opens it, Enter takes the active suggestion, Escape closes the list and then clears the text, Tab leaves the field. The number of suggestions is read in a live region, the found text is marked.

With an active suggestion Home and End go to the first and the last suggestion (without one they move the caret), PageDown and PageUp go 10 suggestions further. Disabled suggestions (key-disabled) have `aria-disabled` and are skipped. A group has a header, the screen reader reads it with the suggestion. With inline-autocomplete the field has `aria-autocomplete="both"`: the added text is selected, typing replaces it, Backspace removes it, Enter or Tab takes it.

## Basic usage

The data are filtered by the text (also in the middle of a word). **select** gets the chosen suggestion with id, label and item; an own text is also allowed.

```html
<a-combobox
  v-model="model"
  :data="cities"
  label="_A_COMBOBOX_EXAMPLE_CITY_"
  @select="selected = $event"
/>
<pre>v-model: {{ model }}, select: {{ selected }}</pre>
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
    const model = ref("");
    // select: { id, label, item } of the chosen suggestion; the text can also be own
    const selected = ref(undefined);
    const cities = [
      { id: "berlin", label: "Berlin" },
      { id: "bern", label: "Bern" },
      { id: "bremen", label: "Bremen" },
      { id: "hamburg", label: "Hamburg" },
      { id: "hannover", label: "Hannover" },
      { id: "munich", label: "München" },
      { id: "vienna", label: "Wien" },
      { id: "zurich", label: "Zürich" },
    ];

    return {
      cities,
      model,
      selected,
    };
  },
};
```

## Options of the list

An array of strings with is-data-simple-array. min-length 0 and open-on-focus show the list at the focus, max-items limits it.

```html
<a-combobox
  v-model="model"
  :data="languages"
  :is-data-simple-array="true"
  :max-items="5"
  :min-length="0"
  :open-on-focus="true"
  label="_A_COMBOBOX_EXAMPLE_LANGUAGE_"
/>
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
    const model = ref("");
    const languages = ["Deutsch", "English", "Español", "Français", "Hrvatski", "Italiano", "Nederlands", "Polski", "Русский", "Українська", "العربية"];

    return {
      languages,
      model,
    };
  },
};
```

## Suggestions of the server

With url the field asks the server after a pause (search-timeout): GET url?search=text (search-api-key). The server filters, an older answer does not replace a newer one, a spinner shows the loading. The file of these docs is static and gives all entries back.

```html
<a-combobox
  v-model="model"
  :search-timeout="300"
  :url="url"
  label="_A_COMBOBOX_EXAMPLE_SEARCH_"
  search-api-key="search"
/>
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
    const model = ref("");
    // GET url?search=<text> after a pause of 300 ms; an older answer does not replace a newer one
    const url = `${ import.meta.env.BASE_URL }assets/mock/select-base.json`;

    return {
      model,
      url,
    };
  },
};
```

## In a form

In **AForm** the field has `type: "combobox"`.

```html
<a-form
  v-model="model"
  :data="dataForm"
/>
<pre>{{ model }}</pre>
```

```js
import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  components: {
    AForm,
  },
  setup() {
    const dataForm = [
      {
        type: "combobox",
        id: "city",
        label: "_A_COMBOBOX_EXAMPLE_CITY_",
        required: true,
        data: [
          { id: "berlin", label: "Berlin" },
          { id: "bern", label: "Bern" },
          { id: "bremen", label: "Bremen" },
          { id: "hamburg", label: "Hamburg" },
          { id: "hannover", label: "Hannover" },
          { id: "munich", label: "München" },
          { id: "vienna", label: "Wien" },
          { id: "zurich", label: "Zürich" },
        ],
      },
    ];
    const model = ref({
      city: "Hamburg",
    });

    return {
      dataForm,
      model,
    };
  },
};
```

## Groups and disabled suggestions

key-group puts the suggestions into groups with a header (WAI-ARIA grouped listbox), the suggestions of a group stay together. key-disabled shows a suggestion that can not be chosen.

```html
<a-combobox
  v-model="model"
  :data="stations"
  :min-length="0"
  :open-on-focus="true"
  key-disabled="isClosed"
  key-group="line"
  label="_A_COMBOBOX_EXAMPLE_STATION_"
/>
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
    const model = ref("");
    // options of a group stay together; a disabled option is shown, the arrows skip it
    const stations = [
      { id: 1, label: "Alexanderplatz", line: "U2" },
      { id: 2, label: "Hauptbahnhof", line: "S5" },
      { id: 3, label: "Potsdamer Platz", line: "U2" },
      { id: 4, label: "Ostkreuz", line: "S5", isClosed: true },
      { id: 5, label: "Zoologischer Garten", line: "U2" },
    ];

    return {
      model,
      stations,
    };
  },
};
```

## Filter and inline autocomplete

filter-mode startsWith finds only the start of a suggestion, ignore-diacritics (default) finds Zürich with zur. inline-autocomplete completes the text with the first suggestion, the added part is selected. filter-callback is an own filter.

```html
<a-combobox
  v-model="model"
  :data="cities"
  :inline-autocomplete="true"
  filter-mode="startsWith"
  label="_A_COMBOBOX_EXAMPLE_CITY_"
/>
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
    const model = ref("");
    // "zur" finds "Zürich" (ignore-diacritics), the first suggestion completes the text
    const cities = [
      { id: "berlin", label: "Berlin" },
      { id: "bern", label: "Bern" },
      { id: "bremen", label: "Bremen" },
      { id: "hamburg", label: "Hamburg" },
      { id: "hannover", label: "Hannover" },
      { id: "munich", label: "München" },
      { id: "vienna", label: "Wien" },
      { id: "zurich", label: "Zürich" },
    ];

    return {
      cities,
      model,
    };
  },
};
```

## Own content and texts

The slot option shows own content of a suggestion, highlight is the text with the marked match. texts changes the texts of the status, a missing key keeps its default.

```html
<a-combobox
  v-model="model"
  :data="people"
  :texts="texts"
  label="_A_COMBOBOX_EXAMPLE_PERSON_"
>
  <template #option="{ item, highlight }">
    <span class="a_d_block">
      <component :is="() => highlight" />
    </span>
    <small class="a_text_muted">{{ item.email }}</small>
  </template>
</a-combobox>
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
    const model = ref("");
    const people = [
      { id: 1, label: "Anna Schmidt", email: "anna@example.com" },
      { id: 2, label: "Andreas Wolf", email: "andreas@example.com" },
      { id: 3, label: "Maria Anders", email: "maria@example.com" },
    ];
    // own texts of the status; a missing key keeps its default
    const texts = {
      noResults: "_A_COMBOBOX_EXAMPLE_NO_PERSON_",
    };

    return {
      model,
      people,
      texts,
    };
  },
};
```

## Hiding content without a translation

These independent flags hide only optional help and label descriptions. The field, its label and validation errors stay visible. Hidden explanations are removed from aria-describedby. The flags also apply to help in readonly views.

*props: `hide-help-text-without-translation`, `hide-label-description-without-translation`*

```html
<a-combobox
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_AVAILABLE_"
  label-description="_DOCS_TRANSLATION_AVAILABLE_"
  hide-help-text-without-translation
  hide-label-description-without-translation
/>
<a-combobox
  label="Field"
  label-position="top"
  help-text="_DOCS_TRANSLATION_MISSING_"
  label-description="_DOCS_TRANSLATION_MISSING_"
  hide-help-text-without-translation
  hide-label-description-without-translation
/>
<a-combobox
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
| always-translate | Boolean |  |  | Forces translation regardless of the `is-translate` flag. |
| change | Function | () => {} |  | Function called when the model changes. It accepts the new model value and additional parameters for processing the change. |
| data | Array | [] |  | Local suggestions: objects (key-id, key-label) or strings (is-data-simple-array). |
| dependencies | Array / Object |  |  | Specifies dependencies that may affect the visibility or behavior of the component based on the values of other elements. |
| disabled | Boolean |  |  | Determines whether the component is disabled. If set to **true**, the component becomes inactive and the user cannot interact with it. |
| errors | String / Array |  |  | Contains text or an array of errors that should be displayed to the user. If there are errors, they are displayed below the component. |
| exclude-render-attributes | Array | [] |  | Array of attributes that should not be rendered for this component. Useful for excluding unnecessary attributes from the final **DOM**. |
| extra | Object |  |  | Variables for translations. |
| filter-callback | Function |  |  | Own filter of the local data: **({ item, label, search }) => boolean**. |
| filter-mode | String | "contains" |  | contains: the text in any place, startsWith: only at the start. |
| floating-flip | Object | () => ({ use: true }) |  | Options of **flip()** of **floating-ui**: the popup goes to the other side when there is not enough space. **{ use: false }** switches it off. |
| floating-offset | Number / Object | 4 |  | Distance in px between the popup and its element (**offset()** of **floating-ui**): a number or an object **{ mainAxis, crossAxis, alignmentAxis }**, e.g. **{ crossAxis: 20 }** moves the popup along the element. |
| floating-shift | Object | () => ({ use: true, padding: 8 }) |  | Options of **shift()** of **floating-ui**: the popup moves into the view. **limiter: true** uses **limitShift()**, **{ use: false }** switches it off. |
| help-text | String |  |  | Help text displayed below the component. Provides the user with additional information or instruction. |
| hide-help-text-without-translation | Boolean | false |  | Hides help-text when its translation is missing, null or empty and removes its aria-describedby reference. Does not hide the field. Default: false. |
| hide-label-description-without-translation | Boolean | false |  | Hides label-description when its translation is missing, null or empty and removes its aria-describedby reference. Does not hide the label or field. Default: false. |
| html-id | String |  |  | Sets the **HTML ID** of the element. Can be used to uniquely identify the component on the page. |
| id | String / Number | uniqueId("a_combobox_") |  | The identifier of the component, which can be used to track or refer to the component in the code. |
| id-prefix | String |  |  | Prefix for the component's **ID**. Used to create a unique identifier based on the specified prefix. |
| ignore-diacritics | Boolean | true |  | The search ignores diacritics: munchen finds München, the mark covers the original chars. |
| in-body | Boolean | true |  | The list is in a container in body and placed at the field (floating-ui): a parent with overflow: hidden (table, modal) does not cut it. |
| inline-autocomplete | Boolean | false |  | The first suggestion completes the text in the field, the added part is selected (`aria-autocomplete="both"`). |
| input-attributes | Object | {} |  | An object of attributes applied directly to the input element. Allows adding or customizing additional input attributes. |
| input-class | String / Object |  |  | **CSS** class(es) applied to the input element. Allows styling the component according to your requirements. |
| is-bottom-sheet-on-mobile | Boolean | true |  | On a small screen (AMobilePlugin) the list is a panel at the bottom of the window, above the virtual keyboard (visualViewport). The focus stays in the field. |
| is-clear-button | Boolean | true |  | Shows a button that clears the text. The default can be set with **AComponentsPlugin**. |
| is-close-by-button-invisible-in-viewport | Boolean | true |  | The popup closes when the button / the field is scrolled out of the view (the window or a parent that scrolls). A popup that covers the field on a small screen or is higher than the window stays open. |
| is-data-simple-array | Boolean |  |  | The data are an array of strings or numbers. |
| is-hide | Boolean |  |  | Determines whether the component should be hidden. If set to **true**, the component is not displayed on the page. |
| is-render | Boolean | true |  | Indicates whether the component should be rendered. If set to **false**, the component will not be created in the **DOM**. |
| is-virtual | Boolean | false |  | Renders only the suggestions near the visible area (virtual list) and shows all found suggestions: max-items is not used. Works also with groups (key-group): the header of a group is a row of the list. |
| key-disabled | String |  |  | Key in the data: a true value shows the suggestion as disabled, it can not be chosen. |
| key-group | String |  |  | Key of the group in the data: the suggestions of a group stay together under a header. |
| key-id | String | "id" |  | Key of the id in the data. |
| key-label | String | "label" |  | Key of the text of a suggestion in the data. |
| key-label-callback | Function |  |  | Text of a suggestion from a function: **({ item }) => …**. |
| label | String / Number |  |  | Label text displayed next to the component. Typically used to describe the purpose of the input element. |
| label-class | String / Object |  |  | **CSS** class(es) applied to the label. Allows customizing the label's style. |
| label-description | String |  |  | Additional description displayed next to the component label. Helps the user better understand the purpose of the field. |
| label-screen-reader | String / Number |  |  | Label intended for screen readers. Useful for improving accessibility. |
| max-items | Number | 10 |  | Maximum number of suggestions. |
| min-length | Number | 1 |  | Number of characters from which the list opens. |
| model-dependencies | Object | {} |  | Determines model dependencies that may affect the visibility or behavior of the component. |
| model-undefined | String / Number / Object / Array / Boolean | "" |  | The value used to reset the model to an undefined state. Useful for clearing the model value. |
| model-value | String / Number |  |  | The text of the field (v-model). |
| open-on-focus | Boolean | false |  | Opens the list at the focus (with min-length 0 also without text). |
| placeholder | String |  |  | Specifies the placeholder text that will be displayed in the input field until the user enters data. The placeholder helps the user understand what data is expected in the field. |
| placement | String | "bottom-start" |  | Position of the popup relative to its element, e.g. **bottom-start**, **top**, **right-end**. **auto**, **auto-start**, **auto-end** choose the side with the most space. |
| popper-container-id | String | "a_tooltip_container" |  | Id of the container in body for in-body and the bottom sheet. |
| readonly | Boolean |  |  | Enables read-only mode, where the value is displayed as text without the possibility of editing. |
| readonly-default | String | "" |  | The default text that is shown if the value is missing in read-only mode. |
| required | Boolean | false |  | Indicates whether the component is required. If set to **true**, the component requires user input. |
| search-api-key | String | "search" |  | Name of the parameter of the text for the server. |
| search-timeout | Number | 300 |  | Pause in ms before the request to the server. |
| texts | Object | { loading, noResults, results } |  | Texts of the status: **loading**, **noResults**, **results** ({{ count }}). Every missing key keeps its default, the defaults can be set with **AComponentsPlugin**. |
| translate-data | Boolean |  |  | The texts of the data are translation keys. |
| type | String | "combobox" |  | Type for **AForm**. |
| url | String |  |  | Address of the server for the suggestions (it filters by the text). |
| url-params | Object |  |  | Other parameters of the request. |
| url-template-data | Object | {} |  | Values for placeholders in the url: **api/{{ id }}/**. |
| virtual-item-size | Number |  |  | Height of one option in px. By default it is measured from the first rendered option. |
| virtual-min-items | Number | 100 |  | The virtual list is used only if the list has at least this count of options. |
| virtual-overscan | Number | 5 |  | Count of additional options that are rendered above and below the visible area. |
| z-index | Number / String |  |  | Stack order of the list. Without it the token --a_combobox_z_index: above modals, so the list in AModal is visible. Set a smaller value if the list must stay under own fixed layers. |

## Events

| name | type | description |
| --- | --- | --- |
| select | Function | A suggestion was taken (Enter or click): **{ id, label, item }**. |
| update:modelValue | Function | The new text (v-model). |

## Slots

| name | description |
| --- | --- |
| option | Own content of a suggestion. Props: **{ item, label, parts, highlight, isActive, isDisabled, index }**. |

## Translations

| key | en |
| --- | --- |
| `_A_COMBOBOX_LOADING_` | Loading suggestions… |
| `_A_COMBOBOX_NO_RESULTS_` | No suggestions |
| `_A_COMBOBOX_RESULTS_{{count}}_` | {{ count }} suggestions available |

## CSS variables (`scss/components/ui/ACombobox.scss`)

| name | value | description |
| --- | --- | --- |
| `--a_combobox_z_index` |  | Stack order of the list, above modals. |
| `--a_combobox_max_height` |  | Maximum height of the list. Longer lists scroll. In body: not higher than the free space. |
| `--a_combobox_sheet_max_height` |  | Maximum height of the bottom sheet on a small screen. |
| `--a_combobox_padding` |  | Padding inside the list. |
| `--a_combobox_font_size` |  | Font size of the list. |
| `--a_combobox_color` |  | Text color of the list. |
| `--a_combobox_bg` |  | Background of the list. |
| `--a_combobox_border_width` |  | Border width of the list. |
| `--a_combobox_border_color` |  | Border color of the list. |
| `--a_combobox_border_radius` |  | Corner radius of the list. |
| `--a_combobox_box_shadow` |  | Shadow of the list. |
| `--a_combobox_option_padding_x` |  | Horizontal padding of an option. |
| `--a_combobox_option_padding_y` |  | Vertical padding of an option. |
| `--a_combobox_option_border_radius` |  | Corner radius of an option. |
| `--a_combobox_option_hover_bg` |  | Background of a hovered option. |
| `--a_combobox_option_active_color` |  | Text color of the active option (arrow keys). |
| `--a_combobox_option_active_bg` |  | Background of the active option (arrow keys). |
| `--a_combobox_group_color` |  | Text color of the header of a group. |
| `--a_combobox_group_font_size` |  | Font size of the header of a group. |
| `--a_combobox_group_font_weight` |  | Font weight of the header of a group. |
