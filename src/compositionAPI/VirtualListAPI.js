import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  unref,
  watch,
} from "vue";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isBrowser,
} from "../utils/isBrowser";

/**
 * The props of the virtual scrolling. Every component with a long list has the same props, only the defaults differ.
 * The defaults can be changed for all components with AComponentsPlugin.
 */
export function getVirtualProps({
  componentName,
  isVirtual = false,
  virtualMinItems = 100,
  virtualOverscan = 5,
}) {
  const getProp = (type, propName, defaultValue) => ({
    type,
    required: false,
    default: () => getPropDefault({ componentName, propName, defaultValue }),
  });

  return {
    // renders only the items near the visible area
    isVirtual: getProp(Boolean, "isVirtual", isVirtual),
    // height of one item in px (by default it is measured at the first rendered item)
    virtualItemSize: getProp(Number, "virtualItemSize", undefined),
    // the virtual scrolling starts at this count of items
    virtualMinItems: getProp(Number, "virtualMinItems", virtualMinItems),
    // count of additional items above and below the visible area
    virtualOverscan: getProp(Number, "virtualOverscan", virtualOverscan),
  };
}

const MAX_SIZE = 8000000; // px. Browsers can not scroll elements that are much higher (about 33 million px in Chrome, 18 million in Firefox).

/**
 * Logic of a virtual list: only the rows near the visible area are rendered.
 * All rows have the same height (itemSize).
 *
 * The list element (listRef) has the height totalHeight (a native scrollbar of scrollRef shows the whole list).
 * The rendered rows (from range.start to range.end) are placed with the offset blockTop in the list element.
 * Pinned rows (e.g. the row with the focus) that are out of the range are placed alone (pinnedExtra).
 * For very long lists (totalHeight would be over MAX_SIZE) the scroll position is mapped linearly to the row,
 * so the scrollbar reaches the first and the last row.
 */
export default function VirtualListAPI({
  count = ref(0),
  enabled = ref(true),
  itemSize = ref(28),
  listRef = ref(undefined),
  overscan = ref(5),
  pinnedIndexes = ref([]),
  scrollRef = ref(undefined),
}) {
  const scrollTop = ref(0);
  const viewportHeight = ref(0);
  const listOffset = ref(0);

  let frame;
  let resizeObserver;
  let boundElement;

  const itemSizeLocal = computed(() => Math.max(1, unref(itemSize) || 1));
  const countLocal = computed(() => Math.max(0, unref(count) || 0));
  const totalSize = computed(() => countLocal.value * itemSizeLocal.value);
  const totalHeight = computed(() => Math.min(totalSize.value, MAX_SIZE));
  const viewport = computed(() => viewportHeight.value || itemSizeLocal.value * 10);

  const maxRelative = computed(() => Math.max(0, totalHeight.value - viewport.value));
  const maxReal = computed(() => Math.max(0, totalSize.value - viewport.value));
  // real pixels per scrolled pixel (1 as long as the list is not too long)
  const ratio = computed(() => maxRelative.value > 0 ? maxReal.value / maxRelative.value : 1);

  const relative = computed(() => {
    return Math.min(Math.max(0, scrollTop.value - listOffset.value), maxRelative.value);
  });
  const realOffset = computed(() => relative.value * ratio.value);

  const range = computed(() => {
    if (!unref(enabled) || countLocal.value === 0) {
      return { start: 0, end: -1 };
    }
    const FIRST = Math.floor(realOffset.value / itemSizeLocal.value);
    const LAST = Math.ceil((realOffset.value + viewport.value) / itemSizeLocal.value);
    const OVERSCAN = Math.max(0, unref(overscan));
    return {
      start: Math.min(countLocal.value - 1, Math.max(0, FIRST - OVERSCAN)),
      end: Math.min(countLocal.value - 1, Math.max(0, LAST + OVERSCAN)),
    };
  });

  const blockTop = computed(() => {
    return relative.value - realOffset.value + range.value.start * itemSizeLocal.value;
  });

  const pinnedExtra = computed(() => {
    if (!unref(enabled)) {
      return [];
    }
    return unref(pinnedIndexes)
      .filter(index => index >= 0 && index < countLocal.value && (index < range.value.start || index > range.value.end))
      .map(index => ({
        index,
        top: blockTop.value + (index - range.value.start) * itemSizeLocal.value,
      }));
  });

  // scrollRef can be the window: the page scrolls, not an element
  const isWindow = element => !!element && element === element.window;
  const getScrollTop = element => isWindow(element) ? element.scrollY : element.scrollTop;
  const getViewportHeight = element => isWindow(element) ? element.innerHeight : element.clientHeight;
  const getScrollerTop = element => isWindow(element) ? 0 : element.getBoundingClientRect().top;

  const measure = () => {
    frame = undefined;
    const SCROLL = unref(scrollRef);
    if (!SCROLL) {
      return;
    }
    scrollTop.value = getScrollTop(SCROLL);
    viewportHeight.value = getViewportHeight(SCROLL);
    const LIST = unref(listRef);
    if (LIST) {
      listOffset.value = LIST.getBoundingClientRect().top - getScrollerTop(SCROLL) + getScrollTop(SCROLL);
    }
  };

  const setScrollTop = (element, top) => {
    if (isWindow(element)) {
      element.scrollTo(0, top);
    } else {
      element.scrollTop = top;
    }
  };

  const schedule = () => {
    if (frame !== undefined) {
      return;
    }
    frame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(measure) : setTimeout(measure, 16);
  };

  const unbind = () => {
    boundElement?.removeEventListener("scroll", schedule);
    if (isWindow(boundElement)) {
      boundElement.removeEventListener("resize", schedule);
    }
    resizeObserver?.disconnect();
    resizeObserver = undefined;
    boundElement = undefined;
    if (frame !== undefined) {
      typeof cancelAnimationFrame === "function" ? cancelAnimationFrame(frame) : clearTimeout(frame);
      frame = undefined;
    }
  };

  const bind = element => {
    unbind();
    if (!isBrowser() || !element) {
      return;
    }
    boundElement = element;
    element.addEventListener("scroll", schedule, { passive: true });
    if (isWindow(element)) {
      // ResizeObserver observes only elements: the window tells its size with "resize"
      element.addEventListener("resize", schedule, { passive: true });
    } else if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(element);
    }
    measure();
  };

  /**
   * Scrolls the list so that the row is visible.
   * align: "auto" (the nearest edge, nothing if the row is visible), "start", "center", "end"
   */
  const scrollToIndex = (index, { align = "auto" } = {}) => {
    const SCROLL = unref(scrollRef);
    if (!SCROLL || countLocal.value === 0) {
      return;
    }
    measure();
    const INDEX = Math.min(countLocal.value - 1, Math.max(0, index));
    const SIZE = itemSizeLocal.value;
    const ROW_TOP = INDEX * SIZE;
    const ON_SCREEN = ROW_TOP - realOffset.value; // the row top in the visible area
    let alignLocal = align;
    if (align === "auto") {
      if (ON_SCREEN < 0) {
        alignLocal = "start";
      } else if (ON_SCREEN > viewport.value - SIZE) {
        alignLocal = "end";
      } else {
        return;
      }
    }
    let target;
    if (alignLocal === "start") {
      target = ROW_TOP;
    } else if (alignLocal === "end") {
      target = ROW_TOP + SIZE - viewport.value;
    } else {
      target = ROW_TOP - (viewport.value - SIZE) / 2;
    }
    target = Math.min(Math.max(0, target), maxReal.value);
    const NEW_RELATIVE = target / ratio.value;
    // the first row: the whole scroll area to the top (e.g. the buttons above the list are visible)
    setScrollTop(SCROLL, NEW_RELATIVE === 0 && INDEX === 0 ? 0 : listOffset.value + NEW_RELATIVE);
    scrollTop.value = getScrollTop(SCROLL);
  };

  /**
   * Rows of the visible area for page keys.
   */
  const pageSize = () => Math.max(1, Math.floor(viewport.value / itemSizeLocal.value) - 1);

  const refresh = () => {
    measure();
    nextTick().then(measure);
  };

  watch(() => unref(scrollRef), element => bind(element), { flush: "post", immediate: true });
  onBeforeUnmount(unbind);

  return {
    blockTop,
    itemSizeLocal,
    pageSize,
    pinnedExtra,
    range,
    refresh,
    scrollToIndex,
    totalHeight,
  };
}
