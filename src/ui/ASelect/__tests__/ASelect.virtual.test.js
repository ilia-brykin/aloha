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
  ASelect,
} from "../../../index";

import {
  setI18n,
  setLanguage,
  updateTranslation,
} from "../../../ATranslation/compositionAPI/ATranslationAPI";

const ITEM_SIZE = 28;
const makeData = count => Array.from({ length: count }, (_, index) => ({
  value: `v${ index }`,
  label: `${ index < count / 2 ? "Apple" : "Banana" } ${ index }`,
}));

const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};

const wrappers = [];
let emitted;

const mountSelect = async(props = {}, count = 1000) => {
  emitted = [];
  const wrapper = mount({
    render: () => h(ASelect, {
      id: "city",
      label: "City",
      data: makeData(count),
      isVirtual: true,
      modelValue: undefined,
      "onUpdate:modelValue": value => emitted.push(value),
      ...props,
    }),
  }, { attachTo: document.body });
  wrappers.push(wrapper);
  await flush();
  return wrapper;
};

const combobox = () => document.querySelector("[role=\"combobox\"]");
const listbox = () => document.getElementById(combobox().getAttribute("aria-controls"));
const options = () => Array.from(listbox().querySelectorAll("[role=\"option\"]"));
const scroller = () => listbox().closest(".a_select_menu__child");
const key = async(target, keyName) => {
  const EVENT = new KeyboardEvent("keydown", { key: keyName, bubbles: true, cancelable: true });
  target.dispatchEvent(EVENT);
  await flush();
  return EVENT;
};
const open = async() => {
  combobox().focus();
  await key(combobox(), "ArrowDown");
};
const scrollTo = async top => {
  scroller().scrollTop = top;
  scroller().dispatchEvent(new Event("scroll"));
  await flush();
};
const positions = () => options().map(option => Number(option.getAttribute("aria-posinset")));
const focusedPosition = () => Number(document.activeElement?.getAttribute("aria-posinset"));

describe("ASelect virtual list", () => {
  beforeAll(() => {
    globalThis.ResizeObserver = class {
      observe() {
      }
      unobserve() {
      }
      disconnect() {
      }
    };
    // jsdom has no layout: the list moves up by the scroll position of its container
    HTMLElement.prototype.getBoundingClientRect = function() {
      const SCROLLER = this.closest?.(".a_select_menu__child");
      const TOP = this.classList?.contains("a_select__virtual") && SCROLLER ? -SCROLLER.scrollTop : 0;
      return { top: TOP, left: 0, right: 0, bottom: TOP, width: 0, height: 0, x: 0, y: TOP };
    };
    Object.defineProperty(HTMLElement.prototype, "clientWidth", {
      configurable: true,
      get() {
        return 300;
      },
    });
    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get() {
        return this.classList?.contains("a_select_menu__child") ? 200 : 0;
      },
    });
  });

  beforeEach(async() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", cb => setTimeout(cb, 0));
    vi.stubGlobal("cancelAnimationFrame", id => clearTimeout(id));
    setI18n({
      en: {
        "_A_SELECT_SEARCH_RESULTS_{{count}}_": "Results: {{count}}",
        _A_SELECT_SEARCH_NO_RESULTS_: "No results",
      },
    });
    setLanguage("en");
    updateTranslation();
    await nextTick();
  });

  afterEach(async() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    setI18n({});
    setLanguage("de");
    updateTranslation();
    await nextTick();
  });

  it("renders only a window of the options with aria-posinset and aria-setsize", async() => {
    await mountSelect();
    await open();
    const RENDERED = options();
    expect(RENDERED.length).toBeGreaterThan(0);
    expect(RENDERED.length).toBeLessThan(40);
    expect(positions()[0]).toBe(1);
    RENDERED.forEach(option => expect(option.getAttribute("aria-setsize")).toBe("1000"));
    expect(listbox().querySelector(".a_select__virtual").style.height).toBe(`${ 1000 * ITEM_SIZE }px`);
  });

  it("without isVirtual or below virtualMinItems all options are rendered", async() => {
    await mountSelect({ isVirtual: false }, 150);
    await open();
    expect(options()).toHaveLength(150);
    expect(options()[0].hasAttribute("aria-setsize")).toBe(false);
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    await mountSelect({}, 50);
    await open();
    expect(options()).toHaveLength(50);
  });

  it("scrolling renders the options of the new position", async() => {
    await mountSelect();
    await open();
    await scrollTo(ITEM_SIZE * 500);
    const POSITIONS = positions();
    expect(POSITIONS).toContain(501);
    expect(POSITIONS).not.toContain(100);
    expect(POSITIONS.length).toBeLessThan(40);
  });

  it("the arrows move through all options, End and Home jump to the ends", async() => {
    await mountSelect();
    await open();
    expect(focusedPosition()).toBe(1);
    await key(document.activeElement, "ArrowDown");
    expect(focusedPosition()).toBe(2);
    await key(document.activeElement, "End");
    expect(focusedPosition()).toBe(1000);
    await key(document.activeElement, "ArrowUp");
    expect(focusedPosition()).toBe(999);
    await key(document.activeElement, "Home");
    expect(focusedPosition()).toBe(1);
    expect(positions()[0]).toBe(1);
  });

  it("PageDown and PageUp move by a page", async() => {
    await mountSelect();
    await open();
    await key(document.activeElement, "PageDown");
    expect(focusedPosition()).toBeGreaterThan(5);
    const AFTER = focusedPosition();
    await key(document.activeElement, "PageUp");
    expect(focusedPosition()).toBeLessThan(AFTER);
  });

  it("the arrows wrap round at the ends", async() => {
    await mountSelect();
    await open();
    await key(document.activeElement, "ArrowUp");
    expect(focusedPosition()).toBe(1000);
    await key(document.activeElement, "ArrowDown");
    expect(focusedPosition()).toBe(1);
  });

  it("a letter jumps to the next option that starts with it, also outside of the window", async() => {
    await mountSelect();
    await open();
    await key(document.activeElement, "b");
    expect(focusedPosition()).toBe(501);
  });

  it("the option with the focus stays in the DOM when it is scrolled away", async() => {
    await mountSelect();
    await open();
    await key(document.activeElement, "ArrowDown");
    expect(focusedPosition()).toBe(2);
    await scrollTo(ITEM_SIZE * 600);
    expect(positions()).toContain(2);
    expect(positions()).toContain(601);
    expect(positions()).not.toContain(3);
    expect(focusedPosition()).toBe(2);
  });

  it("a click selects an option", async() => {
    await mountSelect();
    await open();
    options()[2].click();
    await flush();
    expect(emitted).toEqual(["v2"]);
  });

  it("the search filters all options and tells the count", async() => {
    await mountSelect({ search: true });
    await open();
    const INPUT = document.querySelector(".a_select__search input");
    INPUT.value = "Banana 99";
    INPUT.dispatchEvent(new Event("input", { bubbles: true }));
    await flush();
    vi.advanceTimersByTime(1000);
    await flush();
    expect(positions().length).toBeGreaterThan(0);
    positions().forEach(position => expect(position).toBeLessThanOrEqual(10));
    expect(document.querySelector("[aria-live=\"polite\"]").textContent).toBe("Results: 10");
  });
});
