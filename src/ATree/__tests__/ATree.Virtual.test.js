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

import ATree from "../ATree";

const ITEM_SIZE = 30;
// 100 groups with 10 children each
const DATA = Array.from({ length: 100 }, (_, groupIndex) => ({
  id: `g${ groupIndex }`,
  label: `Group ${ groupIndex }`,
  children: Array.from({ length: 10 }, (__, index) => ({
    id: `g${ groupIndex }_${ index }`,
    label: `Item ${ groupIndex }.${ index }`,
  })),
}));

const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};

const wrappers = [];

const mountTree = async(props = {}) => {
  const wrapper = mount(ATree, {
    props: {
      data: DATA,
      ariaLabel: "Groups",
      isVirtual: true,
      virtualHeight: 300,
      virtualItemSize: ITEM_SIZE,
      "onUpdate:selected": key => wrapper.setProps({ selected: key }),
      ...props,
    },
    attachTo: document.body,
  });
  wrappers.push(wrapper);
  await flush();
  return wrapper;
};

const items = wrapper => wrapper.findAll("[role=treeitem]");
const getItem = (wrapper, id) => items(wrapper).find(item => item.find(".a_tree__label").text() === id);
const getScroller = wrapper => wrapper.find(".a_tree__virtual_scroll").element;
const scrollTo = async(wrapper, top) => {
  getScroller(wrapper).scrollTop = top;
  getScroller(wrapper).dispatchEvent(new Event("scroll"));
  await flush();
};
const keydown = async(element, key) => {
  element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
  await flush();
};

describe("ATree virtual scrolling", () => {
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
    // jsdom has no layout: the tree moves up by the scroll position of its container (300px high)
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function() {
      const SCROLLER = this.closest?.(".a_tree__virtual_scroll");
      const TOP = this.classList?.contains("a_tree") && SCROLLER ? -SCROLLER.scrollTop : 0;
      return { top: TOP, left: 0, right: 0, bottom: TOP, width: 0, height: 0, x: 0, y: TOP };
    });
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(function() {
      return this.classList?.contains("a_tree__virtual_scroll") ? 300 : 0;
    });
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("renders a flat window of the visible nodes with aria-level, aria-posinset and aria-setsize", async() => {
    const wrapper = await mountTree();

    const TREE = wrapper.find("[role=tree]");
    expect(TREE.classes()).toContain("a_tree_virtual");
    expect(TREE.attributes("style")).toContain(`height: ${ 100 * ITEM_SIZE }px`);
    expect(wrapper.find("[role=group]").exists()).toBe(false);

    const ITEMS = items(wrapper);
    expect(ITEMS.length).toBeGreaterThan(0);
    expect(ITEMS.length).toBeLessThan(30);
    expect(ITEMS[0].attributes("aria-level")).toBe("1");
    expect(ITEMS[0].attributes("aria-posinset")).toBe("1");
    expect(ITEMS[0].attributes("aria-setsize")).toBe("100");
    expect(ITEMS[0].attributes("aria-expanded")).toBe("false");
    expect(ITEMS[0].attributes("tabindex")).toBe("0");
  });

  it("expanded nodes: the children follow their parent with aria-level 2, scrolling renders other nodes", async() => {
    const wrapper = await mountTree({ isExpandAll: true });

    expect(wrapper.find("[role=tree]").attributes("style")).toContain(`height: ${ 1100 * ITEM_SIZE }px`);
    const CHILD = getItem(wrapper, "Item 0.0");
    expect(CHILD.attributes("aria-level")).toBe("2");
    expect(CHILD.attributes("aria-posinset")).toBe("1");
    expect(CHILD.attributes("aria-setsize")).toBe("10");
    expect(CHILD.attributes("style")).toContain(`top: ${ ITEM_SIZE }px`);

    // group 50 is the visible node 550 (index)
    await scrollTo(wrapper, 550 * ITEM_SIZE);
    const GROUP = getItem(wrapper, "Group 50");
    expect(GROUP).toBeDefined();
    expect(GROUP.attributes("style")).toContain(`top: ${ 550 * ITEM_SIZE }px`);
    expect(getItem(wrapper, "Item 0.0")).toBeUndefined();
  });

  it("End and Home move the focus through all nodes and scroll the tree", async() => {
    const wrapper = await mountTree({ isExpandAll: true });
    const FIRST = items(wrapper)[0].element;
    FIRST.focus();
    await flush();

    await keydown(FIRST, "End");
    expect(document.activeElement.textContent.trim()).toBe("Item 99.9");
    expect(document.activeElement.getAttribute("tabindex")).toBe("0");
    expect(getScroller(wrapper).scrollTop).toBe(1100 * ITEM_SIZE - 300);

    await keydown(document.activeElement, "Home");
    expect(document.activeElement.textContent.trim()).toBe("Group 0");
    expect(getScroller(wrapper).scrollTop).toBe(0);
  });

  it("the arrows go over the window, the node in the tab order stays in the DOM when it is scrolled away", async() => {
    const wrapper = await mountTree();
    const FIRST = items(wrapper)[0].element;
    FIRST.focus();
    await flush();

    for (let i = 0; i < 20; i++) {
      // eslint-disable-next-line no-await-in-loop
      await keydown(document.activeElement, "ArrowDown");
    }
    expect(document.activeElement.textContent.trim()).toBe("Group 20");

    await scrollTo(wrapper, 80 * ITEM_SIZE);
    const TABBABLE = wrapper.find("[role=treeitem][tabindex='0']");
    expect(TABBABLE.text()).toBe("Group 20");
  });

  it("the node with the focus on a button in the slot stays in the DOM when it is scrolled away", async() => {
    const wrapper = mount(ATree, {
      props: {
        data: DATA,
        ariaLabel: "Groups",
        isVirtual: true,
        virtualHeight: 300,
        virtualItemSize: ITEM_SIZE,
      },
      slots: {
        node: ({ label }) => h("button", { type: "button", class: "slot_button" }, label),
      },
      attachTo: document.body,
    });
    wrappers.push(wrapper);
    await flush();

    const BUTTON = wrapper.findAll(".slot_button")[5].element;
    BUTTON.focus();
    await flush();
    await scrollTo(wrapper, 80 * ITEM_SIZE);

    expect(document.activeElement).toBe(BUTTON);
    const NODE = BUTTON.closest("[role=treeitem]");
    expect(NODE.getAttribute("aria-posinset")).toBe("6");
    expect(NODE.isConnected).toBe(true);

    BUTTON.blur();
    await flush();
    expect(BUTTON.isConnected).toBe(false);
  });

  it("ArrowRight expands a node and the list gets higher", async() => {
    const wrapper = await mountTree();
    const FIRST = items(wrapper)[0].element;
    FIRST.focus();
    await flush();

    await keydown(FIRST, "ArrowRight");
    expect(wrapper.find("[role=tree]").attributes("style")).toContain(`height: ${ 110 * ITEM_SIZE }px`);
    expect(getItem(wrapper, "Item 0.0").attributes("aria-level")).toBe("2");
  });

  it("is not active below virtual-min-items and without is-virtual; without virtual-height the page scrolls", async() => {
    const FEW = await mountTree({ virtualMinItems: 200 });
    expect(FEW.find(".a_tree_virtual").exists()).toBe(false);
    expect(items(FEW)).toHaveLength(100);

    const OFF = await mountTree({ isVirtual: false, isExpandAll: true });
    expect(items(OFF)).toHaveLength(1100);
    expect(OFF.find("[role=group]").exists()).toBe(true);

    const PAGE = await mountTree({ virtualHeight: undefined });
    expect(PAGE.find(".a_tree__virtual_scroll").exists()).toBe(false);
    expect(PAGE.find(".a_tree_virtual").exists()).toBe(true);
  });
});
