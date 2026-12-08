# AFilters (Filters)

Allows filtering data by various criteria.

## Filters Component

**filter-main** shows a quick search with the search button. Filters with **alwaysVisible** are always shown. With **can-save** the user can save the filter values under a name. The values reach **applied-model** only after a click on the search button.

*props: `filter-main`, `filters`, `can-save`, `v-model:applied-model`, `v-model:unapplied-model`, `v-model:main-model`*

```html
<a-filters
  :filters="filters"
  v-model:applied-model="appliedModel"
  v-model:unapplied-model="unappliedModel"
>
</a-filters>
```

```js
import {
  ref,
} from "vue";

import { 
  AFilters,
} from "aloha-vue";
    
export default {
  name: "PageFiltersExample",
  components: {
    AFilters,
  },
  setup() {
    const filters = [
      {
        type: "text",
        id: "search",
        label: "_A_PAGE_FILTER_SEARCH_",
        main: true,
      },
      {
        type: "text",
        id: "aloha",
        label: "_A_PAGE_FILTER_TEXT_",
        alwaysVisible: true,
      },
      {
        type: "date",
        id: "date",
        label: "_A_PAGE_FILTER_DATE_",
        alwaysVisible: true,
      },
    ];

    const appliedModel = ref({});
    const unappliedModel = ref({});
    
    return {
      appliedModel,
      filters,
      unappliedModel,
    };
  },
};
```

## Filters with Default Hidden Filters

Filters without **alwaysVisible** are hidden. The user adds them with the button "New Filter Criterion" and can remove them again. A filter that has a value is shown from the start.

*props: `filters`*

```html
<a-filters
  :filters="filters"
  v-model:applied-model="appliedModel"
  v-model:unapplied-model="unappliedModel"
>
</a-filters>
```

```js
import {
  ref,
} from "vue";

import { 
  AFilters,
} from "aloha-vue";
    
export default {
  name: "PageFiltersDefaultHide",
  components: {
    AFilters,
  },
  setup() {
     const filters = [
      {
        type: "select",
        id: "select1",
        label: "Select 1",
        alwaysVisible: true,
        keyLabel: "label",
        keyId: "id",
        data: [
          {
            label: "Aloha 0",
            id: "aloha_0",
          },
          {
            label: "Aloha 1",
            id: "aloha_1",
          },
        ],
      },
      {
        type: "multiselect",
        id: "select_one_per_group",
        label: "Select one per group",
        alwaysVisible: true,
        keyLabel: "label",
        keyId: "id",
        keyGroup: "group",
        mode: "one_per_group",
        translateData: true,
        data: [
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
        ],
      },
      {
        type: "text",
        id: "search",
        label: "_A_TABLE_FILTER_SEARCH_",
        alwaysVisible: true,
      },
      {
        type: "text",
        id: "aloha",
        label: "_A_TABLE_FILTER_TEXT_",
      },
      {
        type: "dateRange",
        id: "dateRange",
        label: "_A_TABLE_FILTER_INPUT_DATE_RANGE_",
      },
      {
        type: "numberRange",
        id: "numberRange",
        label: "_A_TABLE_FILTER_INPUT_NUMBER_RANGE_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_TABLE_FILTER_DATE_",
      },
      {
        type: "text",
        id: "aloha1",
        label: "_A_TABLE_FILTER_EXTRA_",
      },
      {
        type: "integerRange",
        id: "integerNumber",
        label: "Integer range",
      },
    ];

    const appliedModel = ref({});
    const unappliedModel = ref({});
    
    return {
      appliedModel,
      filters,
      unappliedModel,
    };
  },
};
```

## Filters with checkboxes

Filters with **type: "checkbox"** and **data**: the selected values are shown with their labels in the list of the applied filters, every value can be removed there separately.

*props: `filters`*

```html
<a-filters
  :filters="filters"
  v-model:applied-model="appliedModel"
  v-model:unapplied-model="unappliedModel"
>
</a-filters>
```

```js
import {
  ref,
} from "vue";

import { 
  AFilters,
} from "aloha-vue";
    
export default {
  name: "PageFiltersCheckbox",
  components: {
    AFilters,
  },
  setup() {
     const filters = [
      {
        type: "text",
        id: "search",
        label: "_A_TABLE_FILTER_SEARCH_",
        main: true,
      },
      {
        type: "text",
        id: "aloha",
        label: "_A_TABLE_FILTER_TEXT_",
      },
      {
        type: "numberRange",
        id: "numberRange",
        label: "_A_TABLE_FILTER_INPUT_NUMBER_RANGE_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_TABLE_FILTER_DATE_",
      },
      {
        type: "text",
        id: "aloha1",
        label: "_A_TABLE_FILTER_EXTRA_",
      },
      {
        type: "integerRange",
        id: "integerNumber",
        label: "Integer range",
      },
    ];

    const appliedModel = ref({});
    const unappliedModel = ref({});
    
    return {
      appliedModel,
      filters,
      unappliedModel,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| applied-model | Object | () => ({}) |  | Model of the applied filters: the values after a click on the search button. Use it with v-model:applied-model. |
| can-save | Boolean | false |  | Shows the saved filters and the buttons to save and delete a set of filter values. |
| disabled | Boolean | false |  | Determines whether the component is disabled. If set to **true**, the component becomes inactive and the user cannot interact with it. |
| exclude-render-attributes | Array | () => [] |  | Array of attributes that should not be rendered for this component. Useful for excluding unnecessary attributes from the final **DOM**. |
| filter-center-btn-close-all-class | String / Object | a_btn a_btn_link a_btn_small |  | CSS class of the button that resets all filters in the list of the applied filters. |
| filter-center-btn-close-class | String / Object | a_btn a_btn_secondary |  | CSS class of the button that removes one value in the list of the applied filters. |
| filter-center-btn-go-to-class | String / Object | a_btn a_btn_secondary |  | CSS class of the button with a value in the list of the applied filters. A click opens the filter. |
| filter-center-btn-not-close-class | String / Object | a_btn a_btn_secondary |  | CSS class of the pin icon of a value that cannot be removed (filter with **hasNotClose**). |
| filter-main | Object |  |  | The main filter: one form element (e.g. a quick search) above the other filters, with the search button. Its value is in main-model. |
| filters | Array | () => [] |  | The filters: an array of form elements. The options of one filter are in the table Filter. |
| filters-saved | Array | () => [] |  | Saved sets of filter values **{ label, data }** (with can-save). data is a copy of unapplied-model. |
| id | String | () => uniqueId("a_filters_") |  | The identifier of the component, which can be used to track or refer to the component in the code. |
| main-model | Object |  |  | Model of the main filter (filter-main). Use it with v-model:main-model. |
| show-add-filter-button-when-empty | Boolean | true |  | Shows the button for a new filter also when there are no hidden filters to add. |
| skeleton | Boolean / Object | false |  | Shows **ASkeleton** instead of the spinner while loading. `true` for the default skeleton or an object with the props of ASkeleton, e.g. `{ rows: 5 }`. |
| unapplied-model | Object | () => ({}) |  | Model of the filters while the user changes them, before the search button. Use it with v-model:unapplied-model. |
| update-filters-saved | Function |  |  | Is called after a set of filters is saved, updated or deleted, with **{ action, label, model, filtersSaved }**. Save filtersSaved here, e.g. on the server. |
| view | "top" / "right" | "top" |  | Where the filters are shown: "top" above the content or "right" in a column on the right. |
| view-right-teleport-selector | String |  |  | With **view="right"**: selector of the element the filters are moved into (Teleport). Without it they stay in place. |

## Filter

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| id | String |  | yes | Unique id of the filter and the key of its value in the models. |
| type | String |  | yes | Type of the form element, as in AFormElement, e.g. "text", "select", "checkbox", "date", "dateRange", "numberRange". |
| label | String |  |  | Label of the filter (text or translation key). It is also shown in the list of the applied filters. |
| alwaysVisible | Boolean | false |  | The filter is always shown. The other filters are hidden until the user adds them with the button for a new filter or they have a value. |
| children | Array |  |  | Child filters of a container type (e.g. "fieldset"). Their values are in the same model. |
| hasNotClose | Boolean | false |  | The value cannot be removed in the list of the applied filters: a pin icon is shown instead of the button. |
| hideFilterCenter | Boolean | false |  | The value of the filter is not shown in the list of the applied filters. |
| main | Boolean | false |  | The filter is shown directly in the row of the filters, not in a popup. A click on its value in the list of the applied filters does not open a popup. |
| slotName | String |  |  | Name of the slot that shows the value of the filter. |
| ... |  |  |  | All other props of the form element of this type, e.g. data, keyId, keyLabel, placeholder. |

## Events

| name | type | description |
| --- | --- | --- |
| update:applied-model | Function | Is emitted after a click on the search button and after a value is removed in the list of the applied filters. |
| update:unapplied-model | Function | Is emitted when the user changes a filter, adds or removes it, or applies a saved filter. |
| start-search | Function | Is emitted after a click on the search button, after update:applied-model. Receives **{ model }**: the applied values. |
| update:main-model | Function | Is emitted when the value of the main filter has changed. |

## Slots

| name | description |
| --- | --- |
| [filter.slotName] | Slot with the name from **slotName** of a filter: the value of the filter in the form element and in the list of the applied filters. Receives **{ item, label, extra, inFilterCenter }**. |

## Translations

| key | en |
| --- | --- |
| `_A_FILTERS_ADD_FILTER_` | New Filter Criterion |
| `_A_FILTERS_DELETE_FILTER_BODY_{{name}}_` | Are you sure you want to delete this saved filter **{{ name }}**? |
| `_A_FILTERS_DELETE_FILTER_BTN_DELETE_` | Delete |
| `_A_FILTERS_DELETE_FILTER_HEADER_{{name}}_` | Delete Saved Filter |
| `_A_FILTERS_DELETE_FILTER_MSG_ERROR_{{name}}_` | Selected filter **{{ name }}** could not be removed. |
| `_A_FILTERS_DELETE_FILTER_MSG_SUCCESS_{{name}}_` | Selected filter **{{ name }}** has been removed. |
| `_A_FILTERS_DELETE_FILTER_SAVED_BTN_` | Delete Selected Filter |
| `_A_FILTERS_DELETE_FILTER_SAVED_BTN_DISABLED_` | Cannot delete selected filter. (Saved filter not selected) |
| `_A_FILTERS_DELETE_FILTER_SAVED_BTN_TEXT_` | Delete Filter |
| `_A_FILTERS_DESELECT_ALL_` | Reset |
| `_A_FILTERS_FILTER_SAVED_GROUP_MY_` | My Filters |
| `_A_FILTERS_HOR_CLOSE_DROPDOWN_` | Close |
| `_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_` | Clear filter value {{ filterValue }} for filter: {{ filterLabel }} |
| `_A_FILTERS_HOR_FILTER_HEADER_` | Filter: |
| `_A_FILTERS_HOR_FILTER_NEW_` | New |
| `_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_` | Open filter: {{ filterLabel }} with value {{ filterValue }} |
| `_A_FILTERS_SAVE_FILTER_SAVED_BTN_TEXT_` | Save Filter |
| `_A_FILTERS_SAVE_LABEL_NAME_` | Name |
| `_A_FILTERS_SAVE_MODAL_BODY_PREPEND_` | Please enter a name for the filter to be saved. When entering an existing name, the already saved filter will be updated. When entering a new name, a new filter will be saved. |
| `_A_FILTERS_SAVE_MODAL_HEADER_` | Save Filter |
| `_A_FILTERS_SAVE_MODAL_NAME_HELP_TEXT_{{name}}_` | The filter with the name **"{{ name }}"** will be updated when saving. |
| `_A_FILTERS_SAVE_MSG_ERROR_` | Filter could not be saved. |
| `_A_FILTERS_SAVE_MSG_SUCCESS_CREATE_{{name}}_` | New filter **"{{ name }}"** has been saved. |
| `_A_FILTERS_SAVE_MSG_SUCCESS_UPDATE_{{name}}_` | Filter **"{{ name }}"** has been updated. |
| `_A_FILTERS_SAVE_SELECT_` | Saved Filters |
| `_A_FILTERS_SELECTED_{{count}}_` | {{ count }} selected |
| `_A_FILTERS_START_SEARCH_` | Search |
| `_A_FILTERS_TOP_CLOSE_` | Remove Filter Criterion |

## CSS variables (`scss/components/AFilters.scss`)

| name | value | description |
| --- | --- | --- |
| `--a_filters_top_padding` |  | Padding of the filter panel above the table. |
| `--a_filters_top_form_max_width` |  | Maximum width of the filter form. |
| `--a_filters_top_label_width` |  | Width of the label column of a filter row. |
| `--a_filters_top_subgroup_width` |  | Width of the field column of a filter row. |
| `--a_filters_top_always_visible_padding` |  | Padding of the box with the always visible filters. Smaller below 769px. |
| `--a_filter_hor_divider_border_width` |  | Width of the line under the header and above the footer of the filter dropdown. |
| `--a_filter_hor_divider_border_color` |  | Color of the line under the header and above the footer of the filter dropdown. |
| `--a_filter_hor_hr_border_width` |  | Border widths of the separator line in the filter dropdown (top, right, bottom, left). |
| `--a_filter_hor_hr_border_color` |  | Color of the separator line in the filter dropdown. |
| `--a_filter_hor_hr_margin_y` |  | Space above and below the separator line. |
| `--a_filter_hor_header_font_size` |  | Font size of the header of the filter dropdown. |
| `--a_filter_hor_width` |  | Width of the filter dropdown. |
| `--a_filter_hor_max_width` |  | Maximum width of the filter dropdown. |
| `--a_filter_max_height` |  | Maximum height of the filter dropdown. |
| `--a_filter_hor_padding_x` |  | Horizontal padding inside the filter dropdown. |
| `--a_filter_hor_padding_y` |  | Vertical padding inside the filter dropdown. |
| `--a_filter_hor_body_max_height` |  | Maximum height of the scrollable body of the filter dropdown. |
| `--a_filter_hor_footer_bg` |  | Background of the sticky footer of the filter dropdown (translucent). |
| `--a_filter_hor_footer_actions_bg` |  | Background behind the footer buttons. |
| `--a_table_filters_center_padding` |  | Padding of the list of selected filters between the filter panel and the table. |
