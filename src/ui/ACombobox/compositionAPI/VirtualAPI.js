import {
  computed,
  nextTick,
  onUpdated,
  ref,
  watch,
} from "vue";

import VirtualListAPI from "../../../compositionAPI/VirtualListAPI";

import {
  get,
  isNil,
} from "lodash-es";

const DEFAULT_ITEM_SIZE = 32; // px, until the height of an option is measured

/**
 * Virtual list of the suggestions (ACombobox): only the options near the visible area are in the DOM.
 * The focus stays in the input, the active option (aria-activedescendant) is always in the DOM.
 * Every rendered option has aria-posinset / aria-setsize, so a screen reader says "5 of 1000".
 * Groups (key-group): the header of a group is a row of the flat list (with the height of an option),
 * every option of a group says its group to the screen reader (the header can be not in the DOM).
 * The props are optional: AInputTags uses the same list without virtual scrolling.
 */
export default function VirtualAPI(props, {
  activeIndex = ref(-1),
  isListVisible = computed(() => false),
  popupRef = ref(undefined),
  suggestions = computed(() => []),
}) {
  const listboxRef = ref(undefined);
  const measuredItemSize = ref(0);

  const isVirtualActive = computed(() => {
    return !!props.isVirtual &&
      suggestions.value.length >= (props.virtualMinItems ?? 100);
  });

  /*
   * The rows of the list: the headers of the groups and the options. The suggestions are sorted by the group,
   * the options without a group come first and have no header.
   */
  const virtualRows = computed(() => {
    if (!isVirtualActive.value) {
      return { rows: [], rowIndexByOption: [] };
    }
    const ROWS = [];
    const ROW_INDEX_BY_OPTION = [];
    let lastGroup;
    suggestions.value.forEach((item, index) => {
      const GROUP = props.keyGroup ? get(item, props.keyGroup) : undefined;
      if (!isNil(GROUP) && (index === 0 || GROUP !== lastGroup)) {
        ROWS.push({ isGroup: true, group: GROUP, groupIndex: ROWS.length });
      }
      lastGroup = GROUP;
      ROW_INDEX_BY_OPTION.push(ROWS.length);
      ROWS.push({ item, index, group: GROUP });
    });
    return { rows: ROWS, rowIndexByOption: ROW_INDEX_BY_OPTION };
  });

  const getRowIndex = index => virtualRows.value.rowIndexByOption[index] ?? index;

  const itemSize = computed(() => props.virtualItemSize || measuredItemSize.value || DEFAULT_ITEM_SIZE);

  const {
    blockTop,
    itemSizeLocal: virtualItemSizeLocal,
    pinnedExtra,
    range,
    refresh,
    scrollToIndex,
    totalHeight: virtualTotalHeight,
  } = VirtualListAPI({
    count: computed(() => virtualRows.value.rows.length),
    enabled: isVirtualActive,
    itemSize,
    listRef: listboxRef,
    overscan: computed(() => props.virtualOverscan ?? 5),
    pinnedIndexes: computed(() => activeIndex.value >= 0 ? [getRowIndex(activeIndex.value)] : []),
    scrollRef: popupRef,
  });

  /*
   * One flat list sorted by the row: the window and the active option out of the window,
   * every row (option or header of a group) with its top in the list
   */
  const virtualEntries = computed(() => {
    if (!isVirtualActive.value) {
      return [];
    }
    const ROWS = virtualRows.value.rows;
    const SIZE = virtualItemSizeLocal.value;
    const START = range.value.start;
    const ENTRIES = ROWS
      .slice(START, range.value.end + 1)
      .map((row, index) => ({
        ...row,
        rowIndex: START + index,
        top: blockTop.value + index * SIZE,
      }));
    pinnedExtra.value.forEach(({ index, top }) => {
      ENTRIES.push({ ...ROWS[index], rowIndex: index, top });
    });
    return ENTRIES.sort((a, b) => a.rowIndex - b.rowIndex);
  });

  // The height of an option (one line) is measured once, all options get this height.
  const measureItemSize = () => {
    if (props.virtualItemSize || !isVirtualActive.value) {
      return;
    }
    const ELEMENT = listboxRef.value?.querySelector("[data-virtual-index]");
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

  // the list is shown: the popup has its height now
  watch(isListVisible, isVisible => {
    if (isVisible && isVirtualActive.value) {
      nextTick().then(() => {
        measureItemSize();
        refresh();
      });
    }
  }, { flush: "post" });

  // new suggestions (a new text or the answer of the server) start at the top of the list
  watch(suggestions, () => {
    if (isVirtualActive.value && activeIndex.value === -1) {
      scrollToIndex(0, { align: "start" });
    }
  }, { flush: "post" });

  /**
   * The active option is scrolled into the list. Returns false without virtual scrolling (the normal handling works).
   */
  const scrollToOptionVirtual = index => {
    if (!isVirtualActive.value || index < 0) {
      return false;
    }
    scrollToIndex(getRowIndex(index));
    return true;
  };

  return {
    isVirtualActive,
    listboxRef,
    scrollToOptionVirtual,
    virtualEntries,
    virtualItemSizeLocal,
    virtualTotalHeight,
  };
}
