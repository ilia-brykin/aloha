import {
  nextTick,
  ref,
} from "vue";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import VirtualListAPI from "../VirtualListAPI";

const createScroller = (height = 280) => {
  const element = document.createElement("div");
  Object.defineProperty(element, "clientHeight", { configurable: true, get: () => height });
  element.getBoundingClientRect = () => ({ top: 0 });
  document.body.appendChild(element);
  return element;
};

const create = async(count, extra = {}) => {
  const scrollRef = ref(createScroller());
  const listRef = ref(document.createElement("div"));
  scrollRef.value.appendChild(listRef.value);
  listRef.value.getBoundingClientRect = () => ({ top: -scrollRef.value.scrollTop });
  const api = VirtualListAPI({
    count: ref(count),
    itemSize: ref(28),
    listRef,
    overscan: ref(2),
    scrollRef,
    ...extra,
  });
  await nextTick();
  return { api, scrollRef };
};

describe("VirtualListAPI", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", cb => setTimeout(cb, 0));
    vi.stubGlobal("cancelAnimationFrame", id => clearTimeout(id));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("renders the visible rows with overscan", async() => {
    const { api } = await create(1000);
    api.refresh();
    expect(api.totalHeight.value).toBe(28000);
    expect(api.range.value).toEqual({ start: 0, end: 12 });
    expect(api.pageSize()).toBe(9);
  });

  it("follows the scroll position", async() => {
    const { api, scrollRef } = await create(1000);
    scrollRef.value.scrollTop = 28 * 500;
    scrollRef.value.dispatchEvent(new Event("scroll"));
    vi.runOnlyPendingTimers();
    expect(api.range.value.start).toBe(498);
    expect(api.range.value.end).toBe(512);
  });

  it("scrollToIndex aligns the row", async() => {
    const { api, scrollRef } = await create(1000);
    api.scrollToIndex(100, { align: "start" });
    expect(scrollRef.value.scrollTop).toBe(2800);
    api.scrollToIndex(100, { align: "end" });
    expect(scrollRef.value.scrollTop).toBe(2800 + 28 - 280);
    api.scrollToIndex(100, { align: "center" });
    expect(scrollRef.value.scrollTop).toBe(2800 - (280 - 28) / 2);
    const before = scrollRef.value.scrollTop;
    api.scrollToIndex(104);
    expect(scrollRef.value.scrollTop).toBe(before);
    api.scrollToIndex(999, { align: "start" });
    expect(scrollRef.value.scrollTop).toBe(28000 - 280);
  });

  it("limits the height of huge lists and reaches the last row", async() => {
    const { api, scrollRef } = await create(1000000);
    expect(api.totalHeight.value).toBe(8000000);
    api.scrollToIndex(999999, { align: "end" });
    expect(scrollRef.value.scrollTop).toBeLessThanOrEqual(8000000);
    api.refresh();
    expect(api.range.value.end).toBe(999999);
    api.scrollToIndex(0, { align: "start" });
    api.refresh();
    expect(api.range.value.start).toBe(0);
  });

  it("keeps pinned rows outside of the range", async() => {
    const { api } = await create(1000, { pinnedIndexes: ref([500, 3]) });
    api.refresh();
    expect(api.pinnedExtra.value.map(({ index }) => index)).toEqual([500]);
  });

  it("with the window as scroll area: ResizeObserver is not used (it observes only elements), resize of the window measures", async() => {
    const OBSERVED = [];
    vi.stubGlobal("ResizeObserver", class {
      observe(element) {
        OBSERVED.push(element);
      }
      disconnect() {
      }
    });
    let height = 280;
    vi.spyOn(window, "innerHeight", "get").mockImplementation(() => height);
    const listRef = ref(document.createElement("div"));
    document.body.appendChild(listRef.value);
    listRef.value.getBoundingClientRect = () => ({ top: 0 });
    const api = VirtualListAPI({
      count: ref(1000),
      itemSize: ref(28),
      listRef,
      overscan: ref(0),
      scrollRef: ref(window),
    });
    await nextTick();
    expect(OBSERVED).not.toContain(window);
    const END_BEFORE = api.range.value.end;

    height = 560;
    window.dispatchEvent(new Event("resize"));
    vi.runOnlyPendingTimers();
    await nextTick();
    expect(api.range.value.end).toBeGreaterThan(END_BEFORE);
  });

  it("is empty when disabled", async() => {
    const { api } = await create(1000, { enabled: ref(false) });
    expect(api.range.value).toEqual({ start: 0, end: -1 });
    expect(api.pinnedExtra.value).toEqual([]);
  });
});
