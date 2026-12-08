# AFilters (Filters on the right)

With `view="right"` the component **AFilters** shows the filters in a column on the right of the content instead of above it.

Differences to **view="top"**: all filters are always shown, there is no search button and no button for a new filter, every change goes directly into **applied-model**. The props **filter-main**, **main-model**, **unapplied-model**, **can-save**, **filters-saved**, **update-filters-saved**, **show-add-filter-button-when-empty** work only with **view="top"**, see [AFilters](filters).

## Basic usage

Every change of a filter is applied at once: **applied-model** is updated without a search button. Above the filters the applied values are shown, every value can be removed there.

*props: `view`, `filters`, `v-model:applied-model`*

```html
<a-filters
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
></a-filters>
<pre class="a_mt_3">appliedModel: {{ appliedModel }}</pre>
```

```js
import {
  ref,
} from "vue";

import {
  AFilters,
} from "aloha-vue";

export default {
  name: "PageFiltersRightExample",
  components: {
    AFilters,
  },
  setup() {
    const filters = [
      {
        type: "text",
        id: "aloha",
        label: "_A_PAGE_FILTER_TEXT_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_PAGE_FILTER_DATE_",
      },
      {
        type: "integer",
        id: "integer",
        label: "_A_PAGE_FILTER_INTEGER_",
      },
    ];

    const appliedModel = ref({});

    return {
      appliedModel,
      filters,
    };
  },
};
```

## Filters next to the content

With **view-right-teleport-selector** the filters are moved into another element, here the column on the right of a list. The list is filtered by **applied-model**. The element must exist before AFilters is rendered, so AFilters is shown after onMounted.

*props: `view`, `view-right-teleport-selector`*

```html
<a-filters
  v-if="isMounted"
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
  view-right-teleport-selector="#filters_right_content_aside"
></a-filters>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_8 a_column_12_mobile">
    <ul
      v-if="citiesFiltered.length"
      class="a_mb_0"
    >
      <li
        v-for="city in citiesFiltered"
        :key="city.name"
      >{{ city.name }} ({{ city.country }})</li>
    </ul>
    <a-translation
      v-else
      tag="p"
      text="_A_FILTERS_RIGHT_EXAMPLE_NOT_FOUND_"
    ></a-translation>
  </div>
  <div class="a_column a_column_4 a_column_12_mobile">
    <aside id="filters_right_content_aside"></aside>
  </div>
</div>
```

```js
import {
  computed,
  onMounted,
  ref,
} from "vue";

import {
  AFilters,
  ATranslation,
} from "aloha-vue";

export default {
  name: "PageFiltersRightContent",
  components: {
    AFilters,
    ATranslation,
  },
  setup() {
    const filters = [
      {
        type: "text",
        id: "city",
        label: "_A_FILTERS_RIGHT_EXAMPLE_CITY_",
      },
      {
        type: "checkbox",
        id: "country",
        label: "_A_FILTERS_RIGHT_EXAMPLE_COUNTRY_",
        keyId: "id",
        keyLabel: "label",
        data: [
          { id: "AT", label: "AT" },
          { id: "CH", label: "CH" },
          { id: "DE", label: "DE" },
        ],
      },
    ];

    const cities = [
      { name: "Berlin", country: "DE" },
      { name: "Bern", country: "CH" },
      { name: "Graz", country: "AT" },
      { name: "Hamburg", country: "DE" },
      { name: "Köln", country: "DE" },
      { name: "Wien", country: "AT" },
      { name: "Zürich", country: "CH" },
    ];

    const appliedModel = ref({});
    const isMounted = ref(false);

    const citiesFiltered = computed(() => {
      const CITY = (appliedModel.value.city || "").toLowerCase();
      const COUNTRIES = appliedModel.value.country || [];
      return cities.filter(city => {
        return city.name.toLowerCase().includes(CITY) &&
          (!COUNTRIES.length || COUNTRIES.includes(city.country));
      });
    });

    // The target of the teleport must exist before AFilters is rendered.
    onMounted(() => {
      isMounted.value = true;
    });

    return {
      appliedModel,
      citiesFiltered,
      filters,
      isMounted,
    };
  },
};
```

## List of the applied filters

The applied values are shown above the filters. A filter with **hasNotClose** has a pin instead of the button to remove it, a filter with **hideFilterCenter** is not shown in this list.

*props: `filters`, `v-model:applied-model`*

```html
<a-filters
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
></a-filters>
<pre class="a_mt_3">appliedModel: {{ appliedModel }}</pre>
```

```js
import {
  ref,
} from "vue";

import {
  AFilters,
} from "aloha-vue";

export default {
  name: "PageFiltersRightCenter",
  components: {
    AFilters,
  },
  setup() {
    const data = [
      { id: "aloha_1", label: "Aloha 1" },
      { id: "aloha_2", label: "Aloha 2" },
      { id: "aloha_3", label: "Aloha 3" },
    ];

    const filters = [
      {
        type: "select",
        id: "pinned",
        label: "hasNotClose",
        hasNotClose: true,
        keyId: "id",
        keyLabel: "label",
        deselectable: false,
        data,
      },
      {
        type: "text",
        id: "hidden",
        label: "hideFilterCenter",
        hideFilterCenter: true,
      },
      {
        type: "checkbox",
        id: "checkbox",
        label: "checkbox",
        keyId: "id",
        keyLabel: "label",
        data,
      },
    ];

    const appliedModel = ref({
      pinned: "aloha_1",
      hidden: "Aloha",
      checkbox: ["aloha_2", "aloha_3"],
    });

    return {
      appliedModel,
      filters,
    };
  },
};
```

## Props

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| applied-model | Object | () => ({}) |  | Model of the filters. With **view="right"** every change of a filter goes into it at once. Use it with v-model:applied-model. |
| disabled | Boolean | false |  | Determines whether the component is disabled. If set to **true**, the component becomes inactive and the user cannot interact with it. |
| exclude-render-attributes | Array | () => [] |  | Array of attributes that should not be rendered for this component. Useful for excluding unnecessary attributes from the final **DOM**. |
| filter-center-btn-close-all-class | String / Object | a_btn a_btn_link a_btn_small |  | CSS class of the button that resets all filters in the list of the applied filters. |
| filter-center-btn-close-class | String / Object | a_btn a_btn_secondary |  | CSS class of the button that removes one value in the list of the applied filters. |
| filter-center-btn-go-to-class | String / Object | a_btn a_btn_secondary |  | CSS class of the button with a value in the list of the applied filters. A click opens the filter. |
| filter-center-btn-not-close-class | String / Object | a_btn a_btn_secondary |  | CSS class of the pin icon of a value that cannot be removed (filter with **hasNotClose**). |
| filters | Array | () => [] |  | The filters: an array of form elements. The options of one filter are in the table Filter. |
| id | String | () => uniqueId("a_filters_") |  | The identifier of the component, which can be used to track or refer to the component in the code. |
| skeleton | Boolean / Object | false |  | Shows **ASkeleton** instead of the spinner while loading. `true` for the default skeleton or an object with the props of ASkeleton, e.g. `{ rows: 5 }`. |
| view | "top" / "right" | "top" |  | Where the filters are shown: "top" above the content or "right" in a column on the right. |
| view-right-teleport-selector | String |  |  | With **view="right"**: selector of the element the filters are moved into (Teleport). Without it they stay in place. |

## Filter

| name | type | default | required | description |
| --- | --- | --- | --- | --- |
| id | String |  | yes | Unique id of the filter and the key of its value in the models. |
| type | String |  | yes | Type of the form element, as in AFormElement, e.g. "text", "select", "checkbox", "date", "dateRange", "numberRange". |
| label | String |  |  | Label of the filter (text or translation key). It is also shown in the list of the applied filters. |
| children | Array |  |  | Child filters of a container type (e.g. "fieldset"). Their values are in the same model. |
| hasNotClose | Boolean | false |  | The value cannot be removed in the list of the applied filters: a pin icon is shown instead of the button. |
| hideFilterCenter | Boolean | false |  | The value of the filter is not shown in the list of the applied filters. |
| slotName | String |  |  | Name of the slot that shows the value of the filter. |
| ... |  |  |  | All other props of the form element of this type, e.g. data, keyId, keyLabel, placeholder. |

## Events

| name | type | description |
| --- | --- | --- |
| update:applied-model | Function | Is emitted after every change of a filter and after a value is removed in the list of the applied filters. |
| update:unapplied-model | Function | Is emitted when a value is removed in the list of the applied filters. |

## Slots

| name | description |
| --- | --- |
| [filter.slotName] | Slot with the name from **slotName** of a filter: the value of the filter in the form element and in the list of the applied filters. Receives **{ item, label, extra, inFilterCenter }**. |

## Translations

| key | en |
| --- | --- |
| `_A_FILTERS_DESELECT_ALL_` | Reset |
| `_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_` | Clear filter value {{ filterValue }} for filter: {{ filterLabel }} |
| `_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_` | Open filter: {{ filterLabel }} with value {{ filterValue }} |
| `_A_FILTERS_SELECTED_{{count}}_` | {{ count }} selected |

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
