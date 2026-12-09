import {
  computed,
  nextTick,
  onMounted,
  onUpdated,
  ref,
  toRef,
} from "vue";

import VirtualListAPI from "../../compositionAPI/VirtualListAPI";

import {
  isBrowser,
} from "../../utils/isBrowser";

const DEFAULT_ITEM_SIZE = 24; // px, until the height of an item is measured

/**
 * Virtual scrolling of AList: only the items near the visible area are in the DOM.
 * The scrolled area is the list itself (prop virtualHeight) or, without virtualHeight, the page (window).
 * All items have the same height (virtualItemSize or the measured height of the first item).
 * Nested lists (keyChildren, isDataSimpleArray) and the text view (isHtml: false) are not virtualized.
 * The rendered items are in the normal flow after a spacer with the height of the items above them,
 * so the markers and the paddings of <ul> / <ol> stay as they are.
 * Accessibility: every rendered item has aria-posinset / aria-setsize, an <ol> keeps its numbers (value).
 * The item with the focus (e.g. a link in the slot) stays in the DOM when it is scrolled away (absolute, out of the flow).
 */
export default function VirtualAPI(props) {
  const data = toRef(props, "data");
  const isDataSimpleArray = toRef(props, "isDataSimpleArray");
  const isHtml = toRef(props, "isHtml");
  const isVirtual = toRef(props, "isVirtual");
  const keyChildren = toRef(props, "keyChildren");
  const virtualHeight = toRef(props, "virtualHeight");
  const virtualItemSize = toRef(props, "virtualItemSize");
  const virtualMinItems = toRef(props, "virtualMinItems");
  const virtualOverscan = toRef(props, "virtualOverscan");

  const virtualScrollRef = ref(undefined);
  const virtualListRef = ref(undefined);
  const measuredItemSize = ref(0);
  const focusedIndex = ref(undefined);

  const isVirtualActive = computed(() => {
    return !!isVirtual.value &&
      !!isHtml.value &&
      !keyChildren.value &&
      !isDataSimpleArray.value &&
      data.value.length >= virtualMinItems.value;
  });

  const itemSize = computed(() => virtualItemSize.value || measuredItemSize.value || DEFAULT_ITEM_SIZE);

  // the list scrolls by itself with virtualHeight, otherwise the page scrolls
  const scrollRef = computed(() => {
    if (!isBrowser() || !isVirtualActive.value) {
      return undefined;
    }
    return virtualHeight.value ? virtualScrollRef.value : window;
  });

  const {
    blockTop,
    itemSizeLocal: virtualItemSizeLocal,
    pinnedExtra,
    range,
    refresh,
    totalHeight: virtualTotalHeight,
  } = VirtualListAPI({
    count: computed(() => data.value.length),
    enabled: isVirtualActive,
    itemSize,
    listRef: virtualListRef,
    overscan: virtualOverscan,
    pinnedIndexes: computed(() => focusedIndex.value === undefined ? [] : [focusedIndex.value]),
    scrollRef,
  });

  const virtualItems = computed(() => {
    if (!isVirtualActive.value) {
      return [];
    }
    const START = range.value.start;
    const ITEMS = data.value
      .slice(START, range.value.end + 1)
      .map((item, index) => ({ item, itemIndex: START + index }));
    // the item with the focus out of the window: in the same list (the element is kept), absolute at its place
    pinnedExtra.value.forEach(({ index, top }) => {
      ITEMS.push({
        item: data.value[index],
        itemIndex: index,
        pinnedStyle: { position: "absolute", top: `${ top }px`, insetInline: 0 },
      });
    });
    return ITEMS.sort((a, b) => a.itemIndex - b.itemIndex);
  });

  const virtualStyleScroll = computed(() => {
    if (!isVirtualActive.value || !virtualHeight.value) {
      return undefined;
    }
    const HEIGHT = typeof virtualHeight.value === "number" ? `${ virtualHeight.value }px` : virtualHeight.value;
    return { maxHeight: HEIGHT };
  });

  // The height of an item (one line) is measured once, all items get this height.
  const measureItemSize = () => {
    if (virtualItemSize.value || !isVirtualActive.value) {
      return;
    }
    const ELEMENT = virtualListRef.value?.querySelector("[data-virtual-index]");
    if (!ELEMENT) {
      return;
    }
    const OLD_HEIGHT = ELEMENT.style.height;
    ELEMENT.style.height = "";
    const HEIGHT = ELEMENT.getBoundingClientRect().height;
    ELEMENT.style.height = OLD_HEIGHT;
    if (HEIGHT > 0 && Math.abs(HEIGHT - measuredItemSize.value) > 0.5) {
      measuredItemSize.value = HEIGHT;
      nextTick().then(refresh);
    }
  };

  const onFocusinVirtual = $event => {
    const INDEX = $event.target?.closest?.("[data-virtual-index]")?.getAttribute("data-virtual-index");
    focusedIndex.value = INDEX === undefined || INDEX === null ? undefined : Number(INDEX);
  };

  const onFocusoutVirtual = $event => {
    if (!virtualListRef.value?.contains($event.relatedTarget)) {
      focusedIndex.value = undefined;
    }
  };

  onMounted(measureItemSize);
  onUpdated(() => {
    if (!measuredItemSize.value) {
      measureItemSize();
    }
  });

  return {
    isVirtualActive,
    measureItemSize,
    onFocusinVirtual,
    onFocusoutVirtual,
    virtualBlockTop: blockTop,
    virtualItems,
    virtualItemSizeLocal,
    virtualListRef,
    virtualScrollRef,
    virtualStyleScroll,
    virtualTotalHeight,
  };
}
