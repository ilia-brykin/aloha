import {
  computed,
  nextTick,
  ref,
  watch,
} from "vue";

import {
  getTranslatedText,
} from "../../../ATranslation/compositionAPI/UtilsAPI";

import {
  debounce,
} from "lodash-es";

/**
 * Tells screen readers how many options the search found ("3 results" / "No results").
 * The text is in a live region that is always in the page, it changes only while there is a search text.
 */
export default function SearchStatusAPI({
  getVirtualCount = () => 0,
  loading = computed(() => false),
  menuRef = ref(undefined),
  modelSearch = computed(() => ""),
}) {
  const searchStatusText = ref("");

  const updateStatus = debounce(() => {
    nextTick().then(() => {
      if (!modelSearch.value || loading.value) {
        searchStatusText.value = "";
        return;
      }
      // the options of a virtual list are not all in the DOM: they are counted by the list
      const COUNT = (menuRef.value?.querySelectorAll("[role=\"listbox\"] [role=\"option\"]:not([data-hide]):not([data-virtual-index])").length || 0) +
        getVirtualCount();
      searchStatusText.value = getTranslatedText({
        placeholder: COUNT ? "_A_SELECT_SEARCH_RESULTS_{{count}}_" : "_A_SELECT_SEARCH_NO_RESULTS_",
        extra: { count: COUNT },
      });
    });
  }, 400);

  watch([modelSearch, loading], updateStatus);

  return {
    searchStatusText,
    updateStatusCancel: () => updateStatus.cancel(),
  };
}
