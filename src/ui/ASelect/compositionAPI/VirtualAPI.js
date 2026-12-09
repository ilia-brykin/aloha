import {
  computed,
  nextTick,
  onUpdated,
  ref,
  toRef,
  watch,
} from "vue";

import VirtualListAPI from "../../../compositionAPI/VirtualListAPI";
import {
  getTranslatedText,
} from "../../../ATranslation/compositionAPI/UtilsAPI";

import {
  AKeyId,
  AKeyLabel,
} from "../../../const/AKeys";
import {
  get,
  isFunction,
} from "lodash-es";

const DEFAULT_ITEM_SIZE = 28; // px, until the height of an option is measured

/**
 * Virtual list for the options of ASelect: only the options near the visible area are in the DOM.
 * Groups (key-group, also nested): the header of a group is a row of the flat list (with the height of an option),
 * every option of a group says its groups to the screen reader (the header can be not in the DOM).
 * Accessibility: every rendered option has aria-posinset / aria-setsize (the screen reader says "5 of 1000"),
 * the keys (arrows, Home, End, PageUp, PageDown, letters) work with all options, not only with the rendered ones,
 * the option with the focus is always in the DOM.
 */
export default function VirtualAPI(props, {
  dataGrouped = computed(() => undefined),
  disabledLocal = computed(() => false),
  groupsForLever = computed(() => undefined),
  hasKeyGroup = computed(() => false),
  modelSearch = computed(() => ""),
  searching = ref(false),
  searchingElements = ref({}),
  searchingGroups = ref({}),
  searchingGroupsWithSearchInGroup = ref({}),
  validDataSort = computed(() => []),
}) {
  const isVirtual = toRef(props, "isVirtual");
  const virtualItemSize = toRef(props, "virtualItemSize");
  const virtualMinItems = toRef(props, "virtualMinItems");
  const virtualOverscan = toRef(props, "virtualOverscan");

  const menuChildRef = ref(undefined);
  const virtualListRef = ref(undefined);
  const measuredItemSize = ref(0);
  const focusedIndex = ref(undefined);

  const isVirtualActive = computed(() => {
    return !!isVirtual.value &&
      validDataSort.value.length >= virtualMinItems.value;
  });

  /*
   * The rows of the list with groups, in the same order and with the same search as ACheckboxRadioGroups:
   * a header for every group (not for "_not_grouped"), then its options, then its subgroups.
   */
  const getRowsWithGroups = () => {
    const ROWS = [];
    const LEVELS = groupsForLever.value || {};
    const DATA_GROUPED = dataGrouped.value || {};
    const addGroups = ({ levelIndex, parent, groupLabels }) => {
      const LEVEL = LEVELS[levelIndex];
      if (!LEVEL) {
        return;
      }
      const GROUPS = parent ?
        LEVEL.filter(group => group.allGroupKeys === `${ parent.allGroupKeys }_${ group.groupKey }`) :
        LEVEL;
      GROUPS.forEach(group => {
        let showAllItems = false;
        if (searching.value) {
          const GROUP_KEY_ALL = `${ parent ? `${ parent.groupKey }_` : "" }${ group.groupKey }`;
          showAllItems = !!searchingGroupsWithSearchInGroup.value[GROUP_KEY_ALL];
          if (!searchingGroups.value[GROUP_KEY_ALL] && !showAllItems) {
            return;
          }
        }
        const ITEMS = (DATA_GROUPED[group.allGroupKeys] || []).filter(item => {
          return !searching.value || showAllItems || searchingElements.value[item[AKeyId]];
        });
        if (group.groupKey === "_not_grouped") {
          ITEMS.forEach(item => ROWS.push({ item, groupLabels }));
          return;
        }
        ROWS.push({
          isGroup: true,
          groupKey: group.allGroupKeys,
          groupLabel: group.groupLabel,
          level: levelIndex,
          showSearchHighlight: showAllItems,
        });
        const GROUP_LABELS = [...groupLabels, group.groupLabel];
        ITEMS.forEach(item => ROWS.push({ item, groupLabels: GROUP_LABELS }));
        addGroups({ levelIndex: levelIndex + 1, parent: group, groupLabels: GROUP_LABELS });
      });
    };
    addGroups({ levelIndex: 0, parent: undefined, groupLabels: [] });
    return ROWS;
  };

  // The rows of the list: the options and the headers of the groups. posinset: the number of the option (without headers).
  const virtualRows = computed(() => {
    if (!isVirtualActive.value) {
      return [];
    }
    let rows;
    if (hasKeyGroup.value) {
      rows = getRowsWithGroups();
    } else if (searching.value) {
      rows = validDataSort.value.filter(item => searchingElements.value[item[AKeyId]]).map(item => ({ item }));
    } else {
      rows = validDataSort.value.map(item => ({ item }));
    }
    let posinset = 0;
    rows.forEach(row => {
      if (!row.isGroup) {
        row.posinset = posinset++;
      }
    });
    return rows;
  });

  const virtualItems = computed(() => virtualRows.value);

  const virtualItemsCount = computed(() => virtualRows.value.filter(row => !row.isGroup).length);

  const virtualRowsCount = computed(() => virtualRows.value.length);

  const itemSize = computed(() => virtualItemSize.value || measuredItemSize.value || DEFAULT_ITEM_SIZE);

  const {
    blockTop: virtualBlockTop,
    itemSizeLocal: virtualItemSizeLocal,
    pageSize,
    pinnedExtra,
    range,
    refresh,
    scrollToIndex,
    totalHeight: virtualTotalHeight,
  } = VirtualListAPI({
    count: virtualRowsCount,
    enabled: isVirtualActive,
    itemSize,
    listRef: virtualListRef,
    overscan: virtualOverscan,
    pinnedIndexes: computed(() => focusedIndex.value === undefined ? [] : [focusedIndex.value]),
    scrollRef: menuChildRef,
  });

  const virtualWindowItems = computed(() => {
    return virtualItems.value
      .slice(range.value.start, range.value.end + 1)
      .map((row, index) => ({ ...row, index: range.value.start + index }));
  });

  const virtualPinnedItems = computed(() => {
    return pinnedExtra.value.map(({ index, top }) => ({
      ...virtualItems.value[index],
      index,
      top,
    }));
  });

  // The height of an option (one line) is measured once, all options get this height.
  const measureItemSize = () => {
    if (virtualItemSize.value || !isVirtualActive.value) {
      return;
    }
    const ELEMENT = menuChildRef.value?.querySelector("[data-virtual-index]");
    if (!ELEMENT) {
      return;
    }
    const OLD_HEIGHT = ELEMENT.style.height;
    ELEMENT.style.height = "";
    const HEIGHT = ELEMENT.getBoundingClientRect().height;
    ELEMENT.style.height = OLD_HEIGHT;
    if (HEIGHT > 0 && Math.abs(HEIGHT - measuredItemSize.value) > 0.5) {
      measuredItemSize.value = HEIGHT;
    }
  };

  onUpdated(() => {
    if (!measuredItemSize.value) {
      measureItemSize();
    }
  });

  // a new search starts at the top of the list
  watch(modelSearch, () => scrollToIndex(0, { align: "start" }), { flush: "post" });

  const onShowVirtual = () => {
    if (!isVirtualActive.value) {
      return;
    }
    measureItemSize();
    refresh();
  };

  const onFocusinVirtual = $event => {
    const INDEX = $event.target?.getAttribute?.("data-virtual-index");
    focusedIndex.value = INDEX === null || INDEX === undefined ? undefined : Number(INDEX);
  };

  const onFocusoutVirtual = $event => {
    if (!virtualListRef.value?.contains($event.relatedTarget)) {
      focusedIndex.value = undefined;
    }
  };

  const isItemDisabled = row => {
    if (row.isGroup) {
      return true;
    }
    const ITEM = row.item;
    return !!(disabledLocal.value ||
      (isFunction(props.keyDisabledCallback) && props.keyDisabledCallback({ item: ITEM })) ||
      (props.keyDisabled && get(ITEM, props.keyDisabled)));
  };

  const findEnabled = (startIndex, direction) => {
    const ITEMS = virtualItems.value;
    for (let i = startIndex; i >= 0 && i < ITEMS.length; i += direction) {
      if (!isItemDisabled(ITEMS[i])) {
        return i;
      }
    }
    return -1;
  };

  const focusIndex = index => {
    scrollToIndex(index);
    nextTick().then(() => {
      menuChildRef.value?.querySelector(`[data-virtual-index="${ index }"]`)?.focus({ preventScroll: true });
    });
  };

  const getLabelText = item => {
    return `${ getTranslatedText({ placeholder: `${ item[AKeyLabel] ?? "" }` }) }`
      .replace(/<[^>]*>/g, "")
      .trim()
      .toLowerCase();
  };

  /**
   * The keys of the list for the focused option. Returns false when the default handling of ASelect has to work
   * (the focus is not in the virtual list, or the end of the list is reached and the focus goes to another element).
   */
  const moveFocusVirtual = ({ key, elements = [] }) => {
    if (!isVirtualActive.value) {
      return false;
    }
    const RAW_INDEX = document.activeElement?.getAttribute?.("data-virtual-index");
    if (RAW_INDEX === null || RAW_INDEX === undefined) {
      return false;
    }
    const INDEX = Number(RAW_INDEX);
    const ITEMS = virtualItems.value;
    const COUNT = ITEMS.length;
    const ACTIVE_POSITION = elements.indexOf(document.activeElement);
    const isVirtualOption = element => !!element?.hasAttribute?.("data-virtual-index");
    let target = -1;
    if (key === "ArrowDown") {
      target = findEnabled(INDEX + 1, 1);
      if (target === -1) {
        if (!isVirtualOption(elements[0])) {
          return false;
        }
        target = findEnabled(0, 1);
      }
    } else if (key === "ArrowUp") {
      target = findEnabled(INDEX - 1, -1);
      if (target === -1) {
        if (ACTIVE_POSITION > 0 && !isVirtualOption(elements[ACTIVE_POSITION - 1])) {
          return false;
        }
        target = findEnabled(COUNT - 1, -1);
      }
    } else if (key === "Home") {
      target = findEnabled(0, 1);
    } else if (key === "End") {
      target = findEnabled(COUNT - 1, -1);
    } else if (key === "PageDown") {
      target = findEnabled(Math.min(COUNT - 1, INDEX + pageSize()), -1);
    } else if (key === "PageUp") {
      target = findEnabled(Math.max(0, INDEX - pageSize()), 1);
    } else if (key.length === 1) {
      const CHAR = key.toLowerCase();
      for (let step = 1; step <= COUNT; step++) {
        const INDEX_NEXT = (INDEX + step) % COUNT;
        if (!isItemDisabled(ITEMS[INDEX_NEXT]) && getLabelText(ITEMS[INDEX_NEXT].item).startsWith(CHAR)) {
          target = INDEX_NEXT;
          break;
        }
      }
    }
    if (target === -1) {
      return true;
    }
    focusIndex(target);
    return true;
  };

  // Count of the options that are visible with the search, for screen readers (the options are not all in the DOM)
  const getVirtualCount = () => isVirtualActive.value ? virtualItemsCount.value : 0;

  return {
    getVirtualCount,
    isVirtualActive,
    menuChildRef,
    moveFocusVirtual,
    onFocusinVirtual,
    onFocusoutVirtual,
    onShowVirtual,
    virtualBlockTop,
    virtualItemSizeLocal,
    virtualItemsCount,
    virtualListRef,
    virtualPinnedItems,
    virtualTotalHeight,
    virtualWindowItems,
  };
}
