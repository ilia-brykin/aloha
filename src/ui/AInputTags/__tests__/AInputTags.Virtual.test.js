import {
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
  AInputTags,
} from "../../../index";

const ITEM_SIZE = 32;
const makeData = count => Array.from({ length: count }, (_, index) => ({ id: index, label: `Tag ${ index }` }));

const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};

const mountTags = async(props = {}) => {
  const wrapper = mount(AInputTags, {
    props: {
      id: "tags",
      label: "Tags",
      data: makeData(1000),
      inBody: false,
      isVirtual: true,
      virtualItemSize: ITEM_SIZE,
      modelValue: [],
      "onUpdate:modelValue": value => wrapper.setProps({ modelValue: value }),
      ...props,
    },
    attachTo: document.body,
  });
  await flush();
  return wrapper;
};

const getInput = wrapper => wrapper.find("input");
const getOptions = wrapper => wrapper.findAll("[role='option']");
const type = async(wrapper, text) => {
  await getInput(wrapper).setValue(text);
  await flush();
};
const keydown = async(wrapper, key, options = {}) => {
  const EVENT = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...options });
  getInput(wrapper).element.dispatchEvent(EVENT);
  await flush();
  return EVENT;
};
const getActive = wrapper => document.getElementById(getInput(wrapper).attributes("aria-activedescendant"));

describe("AInputTags virtual list of the suggestions", () => {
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
    // jsdom has no layout: the list moves up by the scroll position of the popup, the popup is 200px high
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function() {
      const POPUP = this.closest?.(".a_combobox__popup");
      const TOP = this.classList?.contains("a_combobox__listbox") && POPUP ? -POPUP.scrollTop : 0;
      return { top: TOP, left: 0, right: 0, bottom: TOP, width: 0, height: 0, x: 0, y: TOP };
    });
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(function() {
      return this.classList?.contains("a_combobox__popup") ? 200 : 0;
    });
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("renders only a window of all suggestions with aria-posinset and aria-setsize", async() => {
    const wrapper = await mountTags();
    await type(wrapper, "Tag");

    const OPTIONS = getOptions(wrapper);
    expect(OPTIONS.length).toBeGreaterThan(0);
    expect(OPTIONS.length).toBeLessThan(30);
    expect(OPTIONS[0].attributes("aria-posinset")).toBe("1");
    expect(OPTIONS[0].attributes("aria-setsize")).toBe("1000");
    expect(wrapper.find(".a_combobox__listbox").attributes("style")).toContain(`height: ${ 1000 * ITEM_SIZE }px`);
  });

  it("the last suggestion is active and in the DOM, Enter adds it as a tag", async() => {
    const wrapper = await mountTags();
    await type(wrapper, "Tag");
    await keydown(wrapper, "ArrowUp");

    expect(getActive(wrapper).getAttribute("aria-posinset")).toBe("1000");
    await keydown(wrapper, "Enter");
    expect(wrapper.props("modelValue")).toEqual(["Tag 999"]);
  });

  it("the chosen tags are no suggestions, the count changes", async() => {
    const wrapper = await mountTags({ modelValue: ["Tag 0"] });
    await type(wrapper, "Tag");

    expect(getOptions(wrapper)[0].attributes("aria-setsize")).toBe("999");
    expect(getOptions(wrapper)[0].text()).toBe("Tag 1");
  });

  it("add all adds all found suggestions, not only max-items", async() => {
    const wrapper = await mountTags({ isAddAll: true });
    await type(wrapper, "Tag 1");

    // Tag 1, Tag 10–19, Tag 100–199: 111 suggestions
    expect(wrapper.find(".a_input_tags__add_all").exists()).toBe(true);
    await keydown(wrapper, "Enter", { ctrlKey: true });
    expect(wrapper.props("modelValue")).toHaveLength(111);
  });

  it("without is-virtual: max-items (10) and no virtual list", async() => {
    const wrapper = await mountTags({ isVirtual: false });
    await type(wrapper, "Tag");

    expect(getOptions(wrapper)).toHaveLength(10);
    expect(wrapper.find(".a_combobox__listbox_virtual").exists()).toBe(false);
  });
});
