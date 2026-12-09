import {
  h,
  nextTick,
} from "vue";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";
import {
  AList,
} from "../../index";

const ITEM_SIZE = 20;
const makeData = count => Array.from({ length: count }, (_, index) => ({ id: index, label: `Item ${ index }` }));

const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};

const mountList = async(props = {}, slots = {}) => {
  const wrapper = mount(AList, {
    props: {
      data: makeData(1000),
      keyId: "id",
      keyLabel: "label",
      isVirtual: true,
      virtualHeight: 200,
      virtualItemSize: ITEM_SIZE,
      ...props,
    },
    slots,
    attachTo: document.body,
  });
  await flush();
  return wrapper;
};

const getItems = wrapper => wrapper.findAll("[data-virtual-index]");
const positions = wrapper => getItems(wrapper).map(item => Number(item.attributes("aria-posinset")));
const scrollTo = async(wrapper, top) => {
  const SCROLLER = wrapper.find(".a_list_virtual__scroll").element;
  SCROLLER.scrollTop = top;
  SCROLLER.dispatchEvent(new Event("scroll"));
  await flush();
};

describe("AList virtual scrolling", () => {
  beforeAll(() => {
    globalThis.ResizeObserver = class {
      observe() {
      }
      disconnect() {
      }
    };
  });

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", cb => setTimeout(cb, 0));
    vi.stubGlobal("cancelAnimationFrame", id => clearTimeout(id));
    // jsdom has no layout: the list moves up by the scroll position of its container (200px high)
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function() {
      const SCROLLER = this.closest?.(".a_list_virtual__scroll");
      const TOP = this.classList?.contains("a_list_virtual") && SCROLLER ? -SCROLLER.scrollTop : 0;
      return { top: TOP, left: 0, right: 0, bottom: TOP, width: 0, height: 0, x: 0, y: TOP };
    });
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(function() {
      return this.classList?.contains("a_list_virtual__scroll") ? 200 : 0;
    });
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("renders only a window of the items with aria-posinset and aria-setsize in a scrolled area", async() => {
    const wrapper = await mountList();

    const SCROLLER = wrapper.find(".a_list_virtual__scroll");
    expect(SCROLLER.attributes("tabindex")).toBe("0");
    expect(SCROLLER.attributes("style")).toContain("max-height: 200px");
    const LIST = wrapper.find("ul.a_list_virtual");
    expect(LIST.attributes("style")).toContain(`height: ${ 1000 * ITEM_SIZE }px`);

    const ITEMS = getItems(wrapper);
    expect(ITEMS.length).toBeGreaterThan(0);
    expect(ITEMS.length).toBeLessThan(30);
    expect(ITEMS[0].element.tagName).toBe("LI");
    expect(ITEMS[0].text()).toBe("Item 0");
    expect(ITEMS[0].attributes("aria-posinset")).toBe("1");
    expect(ITEMS[0].attributes("aria-setsize")).toBe("1000");
    expect(ITEMS[0].attributes("style")).toContain(`height: ${ ITEM_SIZE }px`);
    expect(ITEMS[0].classes()).toContain("a_list_virtual__item");
  });

  it("scrolling renders other items after a spacer with the height of the items above", async() => {
    const wrapper = await mountList();
    await scrollTo(wrapper, 500 * ITEM_SIZE);

    expect(positions(wrapper)).toContain(501);
    expect(positions(wrapper)).not.toContain(1);
    const SPACER = wrapper.find(".a_list_virtual__spacer");
    expect(SPACER.attributes("aria-hidden")).toBe("true");
    const FIRST = positions(wrapper)[0];
    expect(SPACER.attributes("style")).toContain(`height: ${ (FIRST - 1) * ITEM_SIZE }px`);
  });

  it("an ol keeps its numbers (value), the slot listItem works", async() => {
    const wrapper = await mountList({ tag: "ol" }, {
      listItem: ({ item, itemIndex }) => h("b", `${ itemIndex }: ${ item.label }`),
    });
    await scrollTo(wrapper, 300 * ITEM_SIZE);

    const ITEM = getItems(wrapper).find(item => item.attributes("aria-posinset") === "301");
    expect(ITEM.attributes("value")).toBe("301");
    expect(ITEM.find("b").text()).toBe("300: Item 300");
  });

  it("the text is cut in a box inside the item (the marker of ol stays), an ol has room for its longest number", async() => {
    const wrapper = await mountList({ tag: "ol", data: makeData(100000) });
    const ITEM = getItems(wrapper)[0];
    // overflow: hidden on the li would hide its marker in the browser
    expect(ITEM.classes()).toContain("a_list_virtual__item");
    expect(ITEM.find(".a_list_virtual__content").exists()).toBe(true);
    expect(ITEM.find(".a_list_virtual__content").text()).toBe("Item 0");
    // "100000." needs 6 digits
    expect(wrapper.find("ol").attributes("style")).toContain("padding-inline-start: calc(7ch + 0.75rem)");

    // up to 999: the default padding
    const SMALL = await mountList({ tag: "ol", data: makeData(500) });
    expect(SMALL.find("ol").attributes("style")).not.toContain("padding-inline-start");
  });

  it("the item with the focus (a link in the slot) stays in the DOM when it is scrolled away", async() => {
    const wrapper = await mountList({}, {
      listItem: ({ item }) => h("a", { href: "#", class: "link" }, item.label),
    });
    const LINK = getItems(wrapper)[2].find("a").element;
    LINK.focus();
    await flush();

    await scrollTo(wrapper, 500 * ITEM_SIZE);
    const ITEM = getItems(wrapper).find(item => item.attributes("aria-posinset") === "3");
    expect(ITEM).toBeDefined();
    expect(ITEM.element.contains(LINK)).toBe(true);
    expect(document.activeElement).toBe(LINK);
    expect(ITEM.attributes("style")).toContain("position: absolute");
    expect(ITEM.attributes("style")).toContain(`top: ${ 2 * ITEM_SIZE }px`);

    LINK.blur();
    await flush();
    expect(positions(wrapper)).not.toContain(3);
  });

  it("without virtual-height the page scrolls", async() => {
    const wrapper = await mountList({ virtualHeight: undefined });

    expect(wrapper.find(".a_list_virtual__scroll").exists()).toBe(false);
    expect(wrapper.element.tagName).toBe("UL");
    expect(wrapper.classes()).toContain("a_list_virtual");
    expect(getItems(wrapper).length).toBeLessThan(1000);
  });

  it("is not active below virtual-min-items, with key-children, with is-html false and without is-virtual", async() => {
    const FEW = await mountList({ data: makeData(50) });
    expect(FEW.findAll("li")).toHaveLength(50);
    expect(FEW.find(".a_list_virtual").exists()).toBe(false);

    const CHILDREN = await mountList({ keyChildren: "children" });
    expect(CHILDREN.findAll("li")).toHaveLength(1000);

    const TEXT = await mountList({ isHtml: false });
    expect(TEXT.find(".a_list_virtual").exists()).toBe(false);
    expect(TEXT.text()).toContain("Item 999");

    const OFF = await mountList({ isVirtual: false });
    expect(OFF.findAll("li")).toHaveLength(1000);
  });
});
