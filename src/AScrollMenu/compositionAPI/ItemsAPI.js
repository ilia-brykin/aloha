import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  toRef,
  watch,
} from "vue";

import {
  cleanDividers,
  getElementById,
  getLabel,
  getLevel,
  isElementHidden,
  resolveElement,
  slugify,
} from "../utils/utils";

import {
  isBrowser,
} from "../../utils/isBrowser";
import {
  debounce,
  forEach,
  isArray,
} from "lodash-es";

export default function ItemsAPI(props, { emit }) {
  const container = toRef(props, "container");
  const debounceTime = toRef(props, "debounce");
  const items = toRef(props, "items");
  const selector = toRef(props, "selector");
  const selectorDivider = toRef(props, "selectorDivider");

  const itemsCollected = ref([]);
  let observer;

  const itemsLocal = computed(() => {
    if (isArray(items.value)) {
      let dividerIndex = 0;
      return cleanDividers(items.value.map(item => {
        if (item.divider) {
          dividerIndex += 1;
          return {
            id: item.id || `a_scroll_menu_divider_${ dividerIndex }`,
            divider: true,
          };
        }
        return {
          id: item.id,
          label: item.label,
          level: item.level || 2,
        };
      }));
    }
    return itemsCollected.value;
  });

  // The items without the dividers: the links.
  const itemsLinks = computed(() => {
    return itemsLocal.value.filter(item => !item.divider);
  });

  const getContainerElement = () => {
    return resolveElement(container.value, isBrowser() ? document.body : undefined);
  };

  const getUniqueId = (label, usedIds) => {
    const BASE = slugify(label) || "section";
    let id = BASE;
    let index = 2;
    while (usedIds.has(id) || (isBrowser() && document.getElementById(id))) {
      id = `${ BASE }_${ index }`;
      index += 1;
    }
    return id;
  };

  const collect = () => {
    const CONTAINER = getContainerElement();
    if (!CONTAINER || isArray(items.value)) {
      return;
    }
    const RESULT = [];
    const USED_IDS = new Set();
    const SELECTOR = selectorDivider.value ? `${ selector.value }, ${ selectorDivider.value }` : selector.value;
    let dividerIndex = 0;
    forEach(CONTAINER.querySelectorAll(SELECTOR), element => {
      if (selectorDivider.value && element.matches(selectorDivider.value)) {
        if (!isElementHidden(element, CONTAINER)) {
          dividerIndex += 1;
          RESULT.push({
            id: `a_scroll_menu_divider_${ dividerIndex }`,
            divider: true,
          });
        }
        return;
      }
      const LABEL = getLabel(element);
      if (!LABEL || isElementHidden(element, CONTAINER)) {
        return;
      }
      if (!element.id) {
        element.id = getUniqueId(LABEL, USED_IDS);
      }
      USED_IDS.add(element.id);
      RESULT.push({
        id: element.id,
        label: LABEL,
        level: getLevel(element),
      });
    });
    const ITEMS = cleanDividers(RESULT);
    const OLD = JSON.stringify(itemsCollected.value);
    if (OLD !== JSON.stringify(ITEMS)) {
      itemsCollected.value = ITEMS;
      emit("itemsChange", ITEMS);
    }
  };

  const refresh = () => {
    collect();
  };

  const refreshDebounced = debounce(collect, debounceTime.value);

  const stopObserve = () => {
    observer?.disconnect();
    observer = undefined;
  };

  const startObserve = () => {
    stopObserve();
    const CONTAINER = getContainerElement();
    if (!CONTAINER || typeof MutationObserver === "undefined") {
      return;
    }
    observer = new MutationObserver(refreshDebounced);
    observer.observe(CONTAINER, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  };

  onMounted(() => {
    collect();
    startObserve();
  });

  onBeforeUnmount(() => {
    refreshDebounced.cancel();
    stopObserve();
  });

  watch([container, selector, selectorDivider], () => {
    collect();
    startObserve();
  });

  return {
    getContainerElement,
    getElementByItemId: id => getElementById(id, getContainerElement()),
    itemsLinks,
    itemsLocal,
    refresh,
  };
}
