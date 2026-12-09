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

const DEFAULT_ITEM_SIZE = 32; // px, until the height of a node is measured

/**
 * Virtual scrolling of ATree: only the visible nodes (the nodes of the expanded parents) near the visible area
 * are in the DOM. The tree is rendered as a flat list of treeitems with aria-level, aria-posinset and aria-setsize
 * (a flat tree of the WAI-ARIA tree pattern), so a screen reader knows the level and the position of every node.
 * The scrolled area is the tree itself (prop virtualHeight) or, without virtualHeight, the page (window).
 * All nodes have the same height (virtualItemSize or the measured height of the first node).
 * The node in the tab order (roving tabindex) is always in the DOM, the keyboard works with all nodes:
 * the focused node is scrolled into the visible area. The node with the focus inside (e.g. a button in the slot node)
 * stays in the DOM too.
 */
export default function VirtualAPI(props, {
  tabbableKey = computed(() => undefined),
  visibleNodes = computed(() => []),
}) {
  const isVirtual = toRef(props, "isVirtual");
  const virtualHeight = toRef(props, "virtualHeight");
  const virtualItemSize = toRef(props, "virtualItemSize");
  const virtualMinItems = toRef(props, "virtualMinItems");
  const virtualOverscan = toRef(props, "virtualOverscan");

  const virtualScrollRef = ref(undefined);
  const virtualListRef = ref(undefined);
  const measuredItemSize = ref(0);
  // the node that has the focus inside (also on an element in the slot)
  const focusWithinKey = ref(undefined);

  const isVirtualActive = computed(() => {
    return !!isVirtual.value && visibleNodes.value.length >= virtualMinItems.value;
  });

  const indexByKey = computed(() => {
    const INDEXES = new Map();
    if (isVirtualActive.value) {
      visibleNodes.value.forEach((node, index) => INDEXES.set(node.key, index));
    }
    return INDEXES;
  });

  const itemSize = computed(() => virtualItemSize.value || measuredItemSize.value || DEFAULT_ITEM_SIZE);

  // the tree scrolls by itself with virtualHeight, otherwise the page scrolls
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
    scrollToIndex,
    totalHeight: virtualTotalHeight,
  } = VirtualListAPI({
    count: computed(() => visibleNodes.value.length),
    enabled: isVirtualActive,
    itemSize,
    listRef: virtualListRef,
    overscan: virtualOverscan,
    // the node in the tab order: Tab must find it, also when it is scrolled away
    pinnedIndexes: computed(() => {
      return [tabbableKey.value, focusWithinKey.value]
        .map(key => indexByKey.value.get(key))
        .filter((index, position, indexes) => index !== undefined && indexes.indexOf(index) === position);
    }),
    scrollRef,
  });

  // One flat list sorted by the index: the focused node keeps its DOM element (no focus loss)
  const virtualEntries = computed(() => {
    if (!isVirtualActive.value) {
      return [];
    }
    const SIZE = virtualItemSizeLocal.value;
    const START = range.value.start;
    const ENTRIES = visibleNodes.value
      .slice(START, range.value.end + 1)
      .map((node, index) => ({
        node,
        index: START + index,
        top: blockTop.value + index * SIZE,
      }));
    pinnedExtra.value.forEach(({ index, top }) => {
      ENTRIES.push({ node: visibleNodes.value[index], index, top });
    });
    return ENTRIES.sort((a, b) => a.index - b.index);
  });

  const virtualStyleScroll = computed(() => {
    if (!isVirtualActive.value || !virtualHeight.value) {
      return undefined;
    }
    const HEIGHT = typeof virtualHeight.value === "number" ? `${ virtualHeight.value }px` : virtualHeight.value;
    return { maxHeight: HEIGHT };
  });

  // The height of a node (one row) is measured once, all nodes get this height.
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

  onMounted(measureItemSize);
  onUpdated(() => {
    if (!measuredItemSize.value) {
      measureItemSize();
    }
  });

  const onFocusinVirtual = $event => {
    const INDEX = $event.target?.closest?.("[data-virtual-index]")?.getAttribute("data-virtual-index");
    focusWithinKey.value = INDEX === undefined || INDEX === null ? undefined : visibleNodes.value[Number(INDEX)]?.key;
  };

  const onFocusoutVirtual = $event => {
    if (!virtualListRef.value?.contains($event.relatedTarget)) {
      focusWithinKey.value = undefined;
    }
  };

  /**
   * Scrolls the node into the visible area. Returns false without virtual scrolling.
   */
  const scrollToKeyVirtual = key => {
    const INDEX = indexByKey.value.get(key);
    if (INDEX === undefined) {
      return false;
    }
    scrollToIndex(INDEX);
    return true;
  };

  return {
    isVirtualActive,
    onFocusinVirtual,
    onFocusoutVirtual,
    scrollToKeyVirtual,
    virtualEntries,
    virtualItemSizeLocal,
    virtualListRef,
    virtualScrollRef,
    virtualStyleScroll,
    virtualTotalHeight,
  };
}
