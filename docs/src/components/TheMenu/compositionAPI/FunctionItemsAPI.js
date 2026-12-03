export default function FunctionItemsAPI() {
  const functionItems = {
    id: "functions",
    label: "Functions",
    icon: "Code",
    class: "test_menu_functions",
    to: {
      name: "PageFunctionsOverview",
    },
    children: [
      {
        id: "functions_filters",
        label: "Filters",
        class: "test_menu_functions_filters",
        children: [
          {
            id: "PageFilterBoolean",
            label: "filterBoolean",
            class: "test_menu_filter_boolean",
            to: {
              name: "PageFilterBoolean",
            },
          },
          {
            id: "PageFilterCapitalize",
            label: "filterCapitalize",
            class: "test_menu_filter_capitalize",
            to: {
              name: "PageFilterCapitalize",
            },
          },
          {
            id: "PageFilterCurrency",
            label: "filterCurrency",
            class: "test_menu_filter_currency",
            to: {
              name: "PageFilterCurrency",
            },
          },
          {
            id: "PageFilterDate",
            label: "filterDate",
            class: "test_menu_filter_date",
            to: {
              name: "PageFilterDate",
            },
          },
          {
            id: "PageFilterDateRelative",
            label: "filterDateRelative",
            class: "test_menu_filter_daterelative",
            to: {
              name: "PageFilterDateRelative",
            },
          },
          {
            id: "PageFilterDefaultForEmpty",
            label: "filterDefaultForEmpty",
            class: "test_menu_filter_default_for_empty",
            to: {
              name: "PageFilterDefaultForEmpty",
            },
          },
          {
            id: "PageFilterDuration",
            label: "filterDuration",
            class: "test_menu_filter_duration",
            to: {
              name: "PageFilterDuration",
            },
          },
          {
            id: "PageFilterEmail",
            label: "filterEmail",
            class: "test_menu_filter_email",
            to: {
              name: "PageFilterEmail",
            },
          },
          {
            id: "PageFilterEscapeHTML",
            label: "filterEscapeHTML",
            class: "test_menu_filter_escape_html",
            to: {
              name: "PageFilterEscapeHTML",
            },
          },
          {
            id: "PageFilterFileSize",
            label: "filterFileSize",
            class: "test_menu_filter_filesize",
            to: {
              name: "PageFilterFileSize",
            },
          },
          {
            id: "PageFilterFloat",
            label: "filterFloat",
            class: "test_menu_filter_float",
            to: {
              name: "PageFilterFloat",
            },
          },
          {
            id: "PageFilterInitials",
            label: "filterInitials",
            class: "test_menu_filter_initials",
            to: {
              name: "PageFilterInitials",
            },
          },
          {
            id: "PageFilterJson",
            label: "filterJson",
            class: "test_menu_filter_json",
            to: {
              name: "PageFilterJson",
            },
          },
          {
            id: "PageFilterKeyValue",
            label: "filterKeyValue",
            class: "test_menu_filter_key_value",
            to: {
              name: "PageFilterKeyValue",
            },
          },
          {
            id: "PageFilterLimitTo",
            label: "filterLimitTo",
            class: "test_menu_filter_limit_to",
            to: {
              name: "PageFilterLimitTo",
            },
          },
          {
            id: "PageFilterLink",
            label: "filterLink",
            class: "test_menu_filter_link",
            to: {
              name: "PageFilterLink",
            },
          },
          {
            id: "PageFilterList",
            label: "filterList",
            class: "test_menu_filter_list",
            to: {
              name: "PageFilterList",
            },
          },
          {
            id: "PageFilterLowerCase",
            label: "filterLowerCase",
            class: "test_menu_filter_lowercase",
            to: {
              name: "PageFilterLowerCase",
            },
          },
          {
            id: "PageFilterMask",
            label: "filterMask",
            class: "test_menu_filter_mask",
            to: {
              name: "PageFilterMask",
            },
          },
          {
            id: "PageFilterNewlines",
            label: "filterNewlines",
            class: "test_menu_filter_newlines",
            to: {
              name: "PageFilterNewlines",
            },
          },
          {
            id: "PageFilterNumberCompact",
            label: "filterNumberCompact",
            class: "test_menu_filter_numbercompact",
            to: {
              name: "PageFilterNumberCompact",
            },
          },
          {
            id: "PageFilterPercent",
            label: "filterPercent",
            class: "test_menu_filter_percent",
            to: {
              name: "PageFilterPercent",
            },
          },
          {
            id: "PageFilterPropertyByValue",
            label: "filterPropertyByValue",
            class: "test_menu_filter_property_by_value",
            to: {
              name: "PageFilterPropertyByValue",
            },
          },
          {
            id: "PageFilterSearchHighlight",
            label: "filterSearchHighlight",
            class: "test_menu_filter_search_highlight",
            to: {
              name: "PageFilterSearchHighlight",
            },
          },
          {
            id: "PageFilterStripHtml",
            label: "filterStripHtml",
            class: "test_menu_filter_striphtml",
            to: {
              name: "PageFilterStripHtml",
            },
          },
          {
            id: "PageFilterTitleCase",
            label: "filterTitleCase",
            class: "test_menu_filter_titlecase",
            to: {
              name: "PageFilterTitleCase",
            },
          },
          {
            id: "PageFilterTruncateMiddle",
            label: "filterTruncateMiddle",
            class: "test_menu_filter_truncatemiddle",
            to: {
              name: "PageFilterTruncateMiddle",
            },
          },
          {
            id: "PageFilterUpperCase",
            label: "filterUpperCase",
            class: "test_menu_filter_uppercase",
            to: {
              name: "PageFilterUpperCase",
            },
          },
          {
            id: "PageFilterValueByCondition",
            label: "filterValueByCondition",
            class: "test_menu_filter_value_by_condition",
            to: {
              name: "PageFilterValueByCondition",
            },
          },
        ],
      },
      {
        id: "functions_utils",
        label: "Utils",
        class: "test_menu_functions_utils",
        children: [
          {
            id: "PageUtilsAOrderBy",
            label: "aOrderBy",
            class: "test_menu_utils_a_order_by",
            to: {
              name: "PageUtilsAOrderBy",
            },
          },
          {
            id: "PageUtilsASortBy",
            label: "aSortBy",
            class: "test_menu_utils_a_sort_by",
            to: {
              name: "PageUtilsASortBy",
            },
          },
          {
            id: "PageUtilsGetTotalNestedCount",
            label: "getTotalNestedCount",
            class: "test_menu_utils_get_total_nested_count",
            to: {
              name: "PageUtilsGetTotalNestedCount",
            },
          },
          {
            id: "PageUtilsIsArrayOfArrays",
            label: "isArrayOfArrays",
            class: "test_menu_utils_is_array_of_arrays",
            to: {
              name: "PageUtilsIsArrayOfArrays",
            },
          },
          {
            id: "PageUtilsIsArrayOfStrings",
            label: "isArrayOfStrings",
            class: "test_menu_utils_is_array_of_string",
            to: {
              name: "PageUtilsIsArrayOfStrings",
            },
          },
        ],
      },
      {
        id: "functions_utils_math",
        label: "Utils math",
        class: "test_menu_functions_utils_math",
        children: [
          {
            id: "PageUtilsMathIsEven",
            label: "isEven",
            class: "test_menu_is_even",
            to: {
              name: "PageUtilsMathIsEven",
            },
          },
          {
            id: "PageUtilsMathIsOdd",
            label: "isOdd",
            class: "test_menu_is_odd",
            to: {
              name: "PageUtilsMathIsOdd",
            },
          },
        ],
      },
    ],
  };

  return {
    functionItems,
  };
}
