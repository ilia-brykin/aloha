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
  ACombobox,
} from "../../../index";

const ITEM_SIZE = 32;
const makeData = count => Array.from({ length: count }, (_, index) => ({ id: index, label: `City ${ index }` }));

const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};

const mountCombobox = async(props = {}) => {
  const wrapper = mount(ACombobox, {
    props: {
      id: "city",
      label: "City",
      data: makeData(1000),
      inBody: false,
      isVirtual: true,
      virtualItemSize: ITEM_SIZE,
      modelValue: "",
      "onUpdate:modelValue": value => wrapper.setProps({ modelValue: value }),
      ...props,
    },
    attachTo: document.body,
  });
  await flush();
  return wrapper;
};

const getInput = wrapper => wrapper.find("input");
const getListbox = wrapper => wrapper.find("[role='listbox']");
const getOptions = wrapper => wrapper.findAll("[role='option']");
const getPopup = wrapper => wrapper.find(".a_combobox__popup").element;
const type = async(wrapper, text) => {
  await getInput(wrapper).setValue(text);
  await flush();
};
const keydown = async(wrapper, key) => {
  const EVENT = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
  getInput(wrapper).element.dispatchEvent(EVENT);
  await flush();
  return EVENT;
};
const scrollTo = async(wrapper, top) => {
  const POPUP = getPopup(wrapper);
  POPUP.scrollTop = top;
  POPUP.dispatchEvent(new Event("scroll"));
  await flush();
};
const positions = wrapper => getOptions(wrapper).map(option => Number(option.attributes("aria-posinset")));

describe("ACombobox virtual list", () => {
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

  it("renders only a window of all suggestions with aria-posinset and aria-setsize, max-items is not used", async() => {
    const wrapper = await mountCombobox();
    await type(wrapper, "City");

    const OPTIONS = getOptions(wrapper);
    expect(OPTIONS.length).toBeGreaterThan(0);
    expect(OPTIONS.length).toBeLessThan(30);
    expect(OPTIONS[0].attributes("aria-posinset")).toBe("1");
    expect(OPTIONS[0].attributes("aria-setsize")).toBe("1000");
    expect(OPTIONS[0].classes()).toContain("a_combobox__option_virtual");
    expect(getListbox(wrapper).classes()).toContain("a_combobox__listbox_virtual");
    expect(getListbox(wrapper).attributes("style")).toContain(`height: ${ 1000 * ITEM_SIZE }px`);
    expect(wrapper.find(".a_combobox__status").text()).toContain("1000");
  });

  it("scrolling the popup renders other options", async() => {
    const wrapper = await mountCombobox();
    await type(wrapper, "City");

    await scrollTo(wrapper, 500 * ITEM_SIZE);
    const POSITIONS = positions(wrapper);
    expect(POSITIONS).toContain(501);
    expect(POSITIONS).not.toContain(1);
    const OPTION = getOptions(wrapper).find(option => option.attributes("aria-posinset") === "501");
    expect(OPTION.attributes("style")).toContain(`top: ${ 500 * ITEM_SIZE }px`);
  });

  it("the active option is in the DOM (aria-activedescendant), also at the end of the list, and Enter takes it", async() => {
    const wrapper = await mountCombobox();
    await type(wrapper, "City");

    // from nothing up: the last option
    await keydown(wrapper, "ArrowUp");
    const ACTIVE_ID = getInput(wrapper).attributes("aria-activedescendant");
    const ACTIVE = document.getElementById(ACTIVE_ID);
    expect(ACTIVE).not.toBeNull();
    expect(ACTIVE.getAttribute("aria-posinset")).toBe("1000");
    expect(ACTIVE.getAttribute("aria-selected")).toBe("true");
    // the popup is scrolled to the end
    expect(getPopup(wrapper).scrollTop).toBe(1000 * ITEM_SIZE - 200);

    await keydown(wrapper, "Enter");
    expect(wrapper.emitted("select")[0][0].label).toBe("City 999");
    expect(wrapper.props("modelValue")).toBe("City 999");
  });

  it("the active option stays in the DOM when the popup is scrolled away", async() => {
    const wrapper = await mountCombobox();
    await type(wrapper, "City");
    await keydown(wrapper, "ArrowDown");

    await scrollTo(wrapper, 800 * ITEM_SIZE);
    const ACTIVE = document.getElementById(getInput(wrapper).attributes("aria-activedescendant"));
    expect(ACTIVE).not.toBeNull();
    expect(ACTIVE.getAttribute("aria-posinset")).toBe("1");
  });

  it("PageDown and End move the active option through all options", async() => {
    const wrapper = await mountCombobox();
    await type(wrapper, "City");
    await keydown(wrapper, "ArrowDown");
    await keydown(wrapper, "PageDown");
    expect(document.getElementById(getInput(wrapper).attributes("aria-activedescendant")).getAttribute("aria-posinset")).toBe("11");

    await keydown(wrapper, "End");
    expect(document.getElementById(getInput(wrapper).attributes("aria-activedescendant")).getAttribute("aria-posinset")).toBe("1000");
  });

  it("is not active below virtual-min-items and without is-virtual", async() => {
    const FEW = await mountCombobox({ data: makeData(50) });
    await type(FEW, "City");
    expect(getOptions(FEW)).toHaveLength(50);
    expect(getOptions(FEW)[0].attributes("aria-posinset")).toBeUndefined();
    FEW.unmount();

    const OFF = await mountCombobox({ isVirtual: false });
    await type(OFF, "City");
    // max-items (10)
    expect(getOptions(OFF)).toHaveLength(10);
  });

  describe("groups (key-group)", () => {
    // 500 options without a group first, then "Even" and "Odd" (250 each)
    const makeGroupData = () => makeData(1000).map(item => ({
      ...item,
      group: item.id < 500 ? undefined : (item.id % 2 ? "Odd" : "Even"),
    }));

    it("the header of a group is a row of the flat list, the options say their group", async() => {
      const wrapper = await mountCombobox({ data: makeGroupData(), keyGroup: "group" });
      await type(wrapper, "City");

      expect(getListbox(wrapper).classes()).toContain("a_combobox__listbox_virtual");
      // 1000 options + 2 headers
      expect(getListbox(wrapper).attributes("style")).toContain(`height: ${ 1002 * ITEM_SIZE }px`);
      expect(getOptions(wrapper)[0].attributes("aria-setsize")).toBe("1000");
      expect(wrapper.findAll(".a_combobox__group__label_virtual")).toHaveLength(0);

      await scrollTo(wrapper, 495 * ITEM_SIZE);
      const HEADERS = wrapper.findAll(".a_combobox__group__label_virtual");
      expect(HEADERS).toHaveLength(1);
      expect(HEADERS[0].text()).toBe("Even");
      expect(HEADERS[0].attributes("aria-hidden")).toBe("true");
      expect(HEADERS[0].attributes("style")).toContain(`top: ${ 500 * ITEM_SIZE }px`);
      // the first option of the group is under its header, it says its group
      const FIRST = getOptions(wrapper).find(option => option.attributes("aria-posinset") === "501");
      expect(FIRST.attributes("style")).toContain(`top: ${ 501 * ITEM_SIZE }px`);
      expect(FIRST.find(".a_sr_only").text()).toBe(", Even");
      const WITHOUT_GROUP = getOptions(wrapper).find(option => option.attributes("aria-posinset") === "500");
      expect(WITHOUT_GROUP.find(".a_sr_only").exists()).toBe(false);
    });

    it("the arrows skip the headers, the last option of the last group is scrolled into the list", async() => {
      const wrapper = await mountCombobox({ data: makeGroupData(), keyGroup: "group" });
      await type(wrapper, "City");

      // from nothing up: the last option
      await keydown(wrapper, "ArrowUp");
      const ACTIVE = document.getElementById(getInput(wrapper).attributes("aria-activedescendant"));
      expect(ACTIVE.getAttribute("aria-posinset")).toBe("1000");
      expect(getPopup(wrapper).scrollTop).toBe(1002 * ITEM_SIZE - 200);

      await keydown(wrapper, "Escape");
      // "City 5", "City 50"–"City 59": 11 options without a group, then the header "Even" and its options
      await type(wrapper, "City 5");
      for (let i = 0; i < 12; i++) {
        // eslint-disable-next-line no-await-in-loop
        await keydown(wrapper, "ArrowDown");
      }
      const ACTIVE_GROUP = document.getElementById(getInput(wrapper).attributes("aria-activedescendant"));
      expect(ACTIVE_GROUP.getAttribute("aria-posinset")).toBe("12");
      // row 12: the header "Even" is row 11
      expect(ACTIVE_GROUP.getAttribute("style")).toContain(`top: ${ 12 * ITEM_SIZE }px`);
      expect(ACTIVE_GROUP.textContent).toContain("City 500");
    });
  });
});
