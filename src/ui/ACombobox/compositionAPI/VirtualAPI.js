import {
  computed,
  nextTick,
  onUpdated,
  ref,
  watch,
} from "vue";

import VirtualListAPI from "../../../compositionAPI/VirtualListAPI";

const DEFAULT_ITEM_SIZE = 32; // px, until the height of an option is measured

/**
 * Virtual list of the suggestions (ACombobox, only without groups): only the options near the visible area are in the DOM.
 * The focus stays in the input, the active option (aria-activedescendant) is always in the DOM.
 * Every rendered option has aria-posinset / aria-setsize, so a screen reader says "5 of 1000".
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
      !props.keyGroup &&
      suggestions.value.length >= (props.virtualMinItems ?? 100);
  });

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
    count: computed(() => suggestions.value.length),
    enabled: isVirtualActive,
    itemSize,
    listRef: listboxRef,
    overscan: computed(() => props.virtualOverscan ?? 5),
    pinnedIndexes: computed(() => activeIndex.value >= 0 ? [activeIndex.value] : []),
    scrollRef: popupRef,
  });

  /*
   * One flat list sorted by the index: the window and the active option out of the window,
   * every option with its top in the list
   */
  const virtualEntries = computed(() => {
    if (!isVirtualActive.value) {
      return [];
    }
    const SIZE = virtualItemSizeLocal.value;
    const START = range.value.start;
    const ENTRIES = suggestions.value
      .slice(START, range.value.end + 1)
      .map((item, index) => ({
        item,
        index: START + index,
        top: blockTop.value + index * SIZE,
      }));
    pinnedExtra.value.forEach(({ index, top }) => {
      ENTRIES.push({ item: suggestions.value[index], index, top });
    });
    return ENTRIES.sort((a, b) => a.index - b.index);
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
    scrollToIndex(index);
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
