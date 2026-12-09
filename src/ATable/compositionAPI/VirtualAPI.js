import {
  computed,
  nextTick,
  onUpdated,
  ref,
  toRef,
} from "vue";

import VirtualListAPI from "../../compositionAPI/VirtualListAPI";

import {
  isBrowser,
} from "../../utils/isBrowser";

const DEFAULT_ROW_SIZE = 40; // px, until the height of a row is measured
const HEADER_ROWS_COUNT = 1; // for aria-rowindex / aria-rowcount

/**
 * Virtual scrolling of the table rows: only the rows near the visible area are in the DOM.
 * The scrolled area is the table itself (prop virtualHeight) or, without virtualHeight, the page (window).
 * All rows have the same height (virtualItemSize or the measured height of the first row).
 * Accessibility: the table has aria-rowcount, every rendered row has aria-rowindex, so a screen reader knows
 * how many rows there are and which row it is on.
 */
export default function VirtualAPI(props, {
  isMobile = ref(false),
  rowsLocalAll = computed(() => []),
  tableRef = ref(undefined),
}) {
  const isVirtual = toRef(props, "isVirtual");
  const isTree = toRef(props, "isTree");
  const virtualHeight = toRef(props, "virtualHeight");
  const virtualItemSize = toRef(props, "virtualItemSize");
  const virtualMinItems = toRef(props, "virtualMinItems");
  const virtualOverscan = toRef(props, "virtualOverscan");

  const virtualBodyRef = ref(undefined);
  const measuredRowSize = ref(0);

  const isVirtualActive = computed(() => {
    return !!isVirtual.value &&
      !isTree.value &&
      !isMobile.value &&
      rowsLocalAll.value.length >= virtualMinItems.value;
  });

  // the height that is set at the rows (not before it is known, so the natural height of the first row is measured)
  const virtualRowSizeForced = computed(() => virtualItemSize.value || measuredRowSize.value || undefined);

  const virtualRowSize = computed(() => virtualItemSize.value || measuredRowSize.value || DEFAULT_ROW_SIZE);

  // the table scrolls by itself with virtualHeight, otherwise the page scrolls
  const scrollRef = computed(() => {
    if (!isBrowser() || !isVirtualActive.value) {
      return undefined;
    }
    return virtualHeight.value ? tableRef.value : window;
  });

  const {
    blockTop,
    range,
    refresh,
    scrollToIndex,
    totalHeight,
  } = VirtualListAPI({
    count: computed(() => rowsLocalAll.value.length),
    enabled: isVirtualActive,
    itemSize: virtualRowSize,
    listRef: virtualBodyRef,
    overscan: virtualOverscan,
    scrollRef,
  });

  const virtualRows = computed(() => {
    if (!isVirtualActive.value) {
      return [];
    }
    return rowsLocalAll.value
      .slice(range.value.start, range.value.end + 1)
      .map((row, index) => ({ row, rowIndex: range.value.start + index }));
  });

  const virtualStyleTable = computed(() => {
    if (!isVirtualActive.value || !virtualHeight.value) {
      return undefined;
    }
    const HEIGHT = typeof virtualHeight.value === "number" ? `${ virtualHeight.value }px` : virtualHeight.value;
    return { maxHeight: HEIGHT };
  });

  const virtualAriaRowcount = computed(() => {
    return isVirtualActive.value ? rowsLocalAll.value.length + HEADER_ROWS_COUNT : undefined;
  });

  const getAriaRowindex = ({ rowIndex }) => rowIndex + 1 + HEADER_ROWS_COUNT;

  const measureRowSize = () => {
    if (virtualItemSize.value || !isVirtualActive.value) {
      return;
    }
    const ROW = virtualBodyRef.value?.querySelector("[data-virtual-row]");
    const HEIGHT = ROW?.getBoundingClientRect().height;
    if (HEIGHT && HEIGHT !== measuredRowSize.value) {
      measuredRowSize.value = HEIGHT;
      nextTick().then(refresh);
    }
  };

  onUpdated(() => {
    if (!measuredRowSize.value) {
      measureRowSize();
    }
  });

  return {
    getAriaRowindex,
    isVirtualActive,
    measureRowSize,
    scrollToVirtualRow: (index, options) => scrollToIndex(index, options),
    virtualAriaRowcount,
    virtualBlockTop: blockTop,
    virtualBodyRef,
    virtualRowSize,
    virtualRowSizeForced,
    virtualRows,
    virtualStyleTable,
    virtualTotalHeight: totalHeight,
  };
}
