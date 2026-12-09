import {
  computed,
  nextTick,
  onUpdated,
  ref,
  toRef,
  watch,
} from "vue";

import VirtualListAPI from "../../compositionAPI/VirtualListAPI";

import {
  isBrowser,
} from "../../utils/isBrowser";
import {
  get,
  isArray,
} from "lodash-es";

const DEFAULT_ROW_SIZE = 40; // px, until the height of a row is measured
const HEADER_ROWS_COUNT = 1; // for aria-rowindex / aria-rowcount

/**
 * Virtual scrolling of the table rows: only the rows near the visible area are in the DOM.
 * The scrolled area is the table itself (prop virtualHeight) or, without virtualHeight, the page (window).
 * All rows have the same height (virtualItemSize or the measured height of the first row).
 * Accessibility: the table has aria-rowcount, every rendered row has aria-rowindex, so a screen reader knows
 * how many rows there are and which row it is on.
 * Tree (isTree): the rows of the open parents are one flat list, the table keeps the open state of the rows
 * (by the path of the row: "0_2_1"), every row keeps aria-level, aria-posinset and aria-setsize.
 */
export default function VirtualAPI(props, {
  isMobile = ref(false),
  rowsLocalAll = computed(() => []),
  tableRef = ref(undefined),
}) {
  const isVirtual = toRef(props, "isVirtual");
  const isTree = toRef(props, "isTree");
  const isTreeCollapsible = toRef(props, "isTreeCollapsible");
  const isTreeOpened = toRef(props, "isTreeOpened");
  const keyChildren = toRef(props, "keyChildren");
  const virtualHeight = toRef(props, "virtualHeight");
  const virtualItemSize = toRef(props, "virtualItemSize");
  const virtualMinItems = toRef(props, "virtualMinItems");
  const virtualOverscan = toRef(props, "virtualOverscan");

  const virtualBodyRef = ref(undefined);
  const measuredRowSize = ref(0);

  // the open state of the tree rows by the path, only the rows that were toggled
  const treeOpenByPath = ref({});
  const isTreeRowOpen = rowIndexPath => {
    if (rowIndexPath in treeOpenByPath.value) {
      return treeOpenByPath.value[rowIndexPath];
    }
    return !isTreeCollapsible.value || !!isTreeOpened.value;
  };
  const toggleTreeRow = ({ rowIndexPath }) => {
    treeOpenByPath.value = {
      ...treeOpenByPath.value,
      [rowIndexPath]: !isTreeRowOpen(rowIndexPath),
    };
  };
  // new data: the paths are other rows
  watch(rowsLocalAll, () => {
    treeOpenByPath.value = {};
  });

  const isVirtualTree = computed(() => !!isVirtual.value && !!isTree.value && !isMobile.value);

  const getChildren = row => {
    const CHILDREN = keyChildren.value ? get(row, keyChildren.value) : undefined;
    return isArray(CHILDREN) ? CHILDREN : [];
  };

  // the rows of the tree in the order they are shown: the children of the open rows follow their parent
  const treeRowsFlat = computed(() => {
    if (!isVirtualTree.value) {
      return [];
    }
    const RESULT = [];
    const ADD = ({ rows, level, pathParent }) => {
      rows.forEach((row, rowIndex) => {
        const ROW_INDEX_PATH = pathParent === undefined ? `${ rowIndex }` : `${ pathParent }_${ rowIndex }`;
        const CHILDREN = getChildren(row);
        const IS_OPEN = CHILDREN.length > 0 ? isTreeRowOpen(ROW_INDEX_PATH) : undefined;
        RESULT.push({
          row,
          rowIndex,
          rowIndexPath: ROW_INDEX_PATH,
          level,
          rowsLength: rows.length,
          // a boolean for the rows with children, false for the others (the row does not render children)
          isOpen: !!IS_OPEN,
        });
        if (IS_OPEN) {
          ADD({ rows: CHILDREN, level: level + 1, pathParent: ROW_INDEX_PATH });
        }
      });
    };
    ADD({ rows: rowsLocalAll.value, level: 1, pathParent: undefined });
    return RESULT;
  });

  const virtualRowsCount = computed(() => {
    return isVirtualTree.value ? treeRowsFlat.value.length : rowsLocalAll.value.length;
  });

  const isVirtualActive = computed(() => {
    return !!isVirtual.value &&
      !isMobile.value &&
      virtualRowsCount.value >= virtualMinItems.value;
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
    count: virtualRowsCount,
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
    if (isVirtualTree.value) {
      return treeRowsFlat.value
        .slice(range.value.start, range.value.end + 1)
        .map((entry, index) => ({ ...entry, flatIndex: range.value.start + index }));
    }
    return rowsLocalAll.value
      .slice(range.value.start, range.value.end + 1)
      .map((row, index) => ({ row, rowIndex: range.value.start + index, flatIndex: range.value.start + index }));
  });

  const virtualStyleTable = computed(() => {
    if (!isVirtualActive.value || !virtualHeight.value) {
      return undefined;
    }
    const HEIGHT = typeof virtualHeight.value === "number" ? `${ virtualHeight.value }px` : virtualHeight.value;
    return { maxHeight: HEIGHT };
  });

  const virtualAriaRowcount = computed(() => {
    return isVirtualActive.value ? virtualRowsCount.value + HEADER_ROWS_COUNT : undefined;
  });

  // flatIndex: the index in the list of all rows that are shown (in a tree: with the children of the open rows)
  const getAriaRowindex = ({ flatIndex }) => flatIndex + 1 + HEADER_ROWS_COUNT;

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
    isVirtualTree,
    toggleTreeRow,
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
