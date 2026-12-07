import {
  nextTick,
} from "vue";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import AScrollMenu from "../AScrollMenu";

const FRAME = 20;

function setTops(tops) {
  Object.entries(tops).forEach(([id, top]) => {
    document.getElementById(id).getBoundingClientRect = () => ({ top });
  });
}

async function scrollTo(position) {
  Object.defineProperty(globalThis, "scrollY", { value: position, configurable: true });
  globalThis.dispatchEvent(new Event("scroll"));
  await vi.advanceTimersByTimeAsync(FRAME);
}

describe("AScrollMenu", () => {
  let wrapper;

  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = `
      <main id="main">
        <h1>Page</h1>
        <h2 id="first">First section</h2>
        <h3>Nested part</h3>
        <h2>First section</h2>
        <div hidden><h2>Hidden section</h2></div>
        <h2 id="last">Last section</h2>
      </main>`;
    globalThis.scrollTo = vi.fn();
    Object.defineProperty(document.documentElement, "scrollHeight", { value: 3000, configurable: true });
    Object.defineProperty(globalThis, "innerHeight", { value: 800, configurable: true });
    Object.defineProperty(globalThis, "scrollY", { value: 0, configurable: true });
    globalThis.history.replaceState(null, "", "/");
  });

  afterEach(() => {
    wrapper?.unmount();
    wrapper = undefined;
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  const create = async(props = {}, options = {}) => {
    wrapper = mount(AScrollMenu, {
      attachTo: document.body,
      props,
      ...options,
    });
    await nextTick();
    return wrapper;
  };

  it("collects the headings, gives ids, nests the levels and skips the hidden ones", async() => {
    await create();
    const links = wrapper.findAll(".a_scroll_menu__link");
    expect(links.map(link => link.text())).toEqual(["First section", "Nested part", "First section", "Last section"]);
    expect(wrapper.findAll(".a_scroll_menu__item_level_3")).toHaveLength(1);
    const ids = links.map(link => link.attributes("href"));
    expect(ids[0]).toBe("#first");
    expect(new Set(ids).size).toBe(4);
    expect(document.querySelectorAll("#main [id]")).toHaveLength(4);
  });

  it("is a nav with a label and marks only the active link with aria-current", async() => {
    await create();
    expect(wrapper.get("nav").attributes("aria-label")).toBe("_A_SCROLL_MENU_ARIA_LABEL_");
    expect(wrapper.findAll("[aria-current]")).toHaveLength(1);
    expect(wrapper.get("[aria-current]").attributes("aria-current")).toBe("location");
  });

  it("renders nothing below minItems", async() => {
    await create({ minItems: 5 });
    expect(wrapper.find("nav").exists()).toBe(false);
  });

  it("uses the manual items before the headings", async() => {
    await create({ items: [{ id: "a", label: "A" }, { id: "b", label: "B", level: 3 }] });
    expect(wrapper.findAll(".a_scroll_menu__link").map(link => link.text())).toEqual(["A", "B"]);
  });

  it("renders the dividers of the manual items and drops them at the edges and twice in a row", async() => {
    await create({
      items: [
        { divider: true },
        { id: "a", label: "A" },
        { divider: true },
        { divider: true },
        { id: "b", label: "B" },
        { divider: true },
      ],
    });
    const items = wrapper.findAll(".a_scroll_menu__list > li");
    expect(items.map(item => item.classes("a_scroll_menu__divider"))).toEqual([false, true, false]);
    expect(items[1].attributes("role")).toBe("separator");
    expect(items[1].find("a").exists()).toBe(false);
  });

  it("collects the dividers with selectorDivider and does not count them for minItems", async() => {
    document.getElementById("last").insertAdjacentHTML("beforebegin", "<hr class=\"menu_divider\">");
    document.getElementById("first").insertAdjacentHTML("beforebegin", "<hr class=\"menu_divider\">");
    await create({ selectorDivider: ".menu_divider" });
    const items = wrapper.findAll(".a_scroll_menu__list > li");
    expect(items.map(item => item.classes("a_scroll_menu__divider"))).toEqual([false, false, false, true, false]);
    expect(wrapper.emitted("itemsChange")[0][0][3]).toEqual({ id: "a_scroll_menu_divider_2", divider: true });

    wrapper.unmount();
    await create({ selectorDivider: ".menu_divider", selector: "h2#last", minItems: 2 });
    expect(wrapper.find("nav").exists()).toBe(false);
  });

  it("rebuilds the items after a change of the DOM and after a change of the text", async() => {
    await create();
    document.getElementById("last").textContent = "Final section";
    await vi.advanceTimersByTimeAsync(200);
    expect(wrapper.findAll(".a_scroll_menu__link").map(link => link.text()).pop()).toBe("Final section");
    document.getElementById("main").insertAdjacentHTML("beforeend", "<h2>New</h2>");
    await vi.advanceTimersByTimeAsync(200);
    expect(wrapper.findAll(".a_scroll_menu__link")).toHaveLength(5);
    expect(wrapper.emitted("itemsChange").length).toBeGreaterThan(1);
  });

  it("activates the last heading above the offset line and the last item at the bottom", async() => {
    await create({ offset: 60 });
    const tops = [-300, -100, 400];
    [...document.querySelectorAll("#main h2, #main h3")].slice(0, 3).forEach((element, index) => {
      element.getBoundingClientRect = () => ({ top: tops[index] });
    });
    setTops({ last: 500 });
    await scrollTo(400);
    expect(wrapper.get(".a_scroll_menu__link_active").text()).toBe("Nested part");
    [...document.querySelectorAll("#main h2, #main h3")].slice(0, 3).forEach(element => {
      element.getBoundingClientRect = () => ({ top: -200 });
    });
    setTops({ last: 50 });
    await scrollTo(800);
    expect(wrapper.get(".a_scroll_menu__link_active").text()).toBe("Last section");
    await scrollTo(2200);
    expect(wrapper.get(".a_scroll_menu__link_active").text()).toBe("Last section");
    expect(wrapper.emitted("update:modelValue").pop()[0]).toBe("last");
  });

  it("scrolls on a click, keeps the clicked item active, sets the hash and the focus", async() => {
    await create({ offset: 60 });
    setTops({ first: -300, last: 1000 });
    const last = document.getElementById("last");
    await wrapper.findAll(".a_scroll_menu__link")[3].trigger("click");
    expect(globalThis.scrollTo).toHaveBeenCalledWith({ top: 940, behavior: "smooth" });
    expect(globalThis.location.hash).toBe("#last");
    expect(document.activeElement).toBe(last);
    expect(last.getAttribute("tabindex")).toBe("-1");
    expect(wrapper.get(".a_scroll_menu__link_active").text()).toBe("Last section");
    await scrollTo(100);
    expect(wrapper.get(".a_scroll_menu__link_active").text()).toBe("Last section");
  });

  it("does not scroll if click is prevented and does not touch clicks with a modifier key", async() => {
    await create({ onClick: event => event.event.preventDefault() });
    setTops({ first: 0, last: 1000 });
    await wrapper.findAll(".a_scroll_menu__link")[3].trigger("click");
    expect(globalThis.scrollTo).not.toHaveBeenCalled();
    wrapper.unmount();
    await create();
    setTops({ first: 0, last: 1000 });
    await wrapper.findAll(".a_scroll_menu__link")[3].trigger("click", { ctrlKey: true });
    expect(globalThis.scrollTo).not.toHaveBeenCalled();
  });

  it("does not change the address with isHashUpdate=false or in the hash mode of the router", async() => {
    await create({ isHashUpdate: false });
    setTops({ first: 0, last: 1000 });
    await wrapper.findAll(".a_scroll_menu__link")[3].trigger("click");
    expect(globalThis.location.hash).toBe("");
    wrapper.unmount();
    globalThis.history.replaceState(null, "", "/#/button");
    await create();
    setTops({ first: 0, last: 1000 });
    await wrapper.findAll(".a_scroll_menu__link")[3].trigger("click");
    expect(globalThis.location.hash).toBe("#/button");
  });

  it("scrolls once to the heading of the address", async() => {
    setTops({ first: 0 });
    globalThis.history.replaceState(null, "", "/#last");
    document.getElementById("last").getBoundingClientRect = () => ({ top: 700 });
    await create({ offset: 10 });
    await nextTick();
    await vi.advanceTimersByTimeAsync(FRAME);
    expect(globalThis.scrollTo).toHaveBeenCalledWith({ top: 690, behavior: "auto" });
  });

  it("works with the exposed scrollTo and activeId", async() => {
    await create();
    setTops({ first: 0, last: 500 });
    expect(wrapper.vm.scrollTo("unknown")).toBe(false);
    expect(wrapper.vm.scrollTo("last")).toBe(true);
    expect(wrapper.vm.activeId).toBe("last");
  });

  it("renders the slots title and item", async() => {
    await create({}, {
      slots: {
        title: "<b class=\"own_title\">Contents</b>",
        item: "<template #item=\"{ item, isActive }\"><i class=\"own_item\">{{ item.label }} {{ isActive }}</i></template>",
      },
    });
    expect(wrapper.get(".own_title").text()).toBe("Contents");
    expect(wrapper.findAll(".own_item")).toHaveLength(4);
  });

  it("reads the default of the props from the plugin", async() => {
    const { componentsPluginOptions } = await import("../../plugins/AComponentsPlugin");
    componentsPluginOptions.AScrollMenu = { props: { minItems: 10 } };
    try {
      await create();
      expect(wrapper.find("nav").exists()).toBe(false);
    } finally {
      delete componentsPluginOptions.AScrollMenu;
    }
  });

  it("ignores screen reader only text in the label", async() => {
    document.body.innerHTML = `<main id="main"><h2>Props<span class="a_sr_only">Total: 21</span><span>(21)</span></h2><h2>Slots</h2></main>`;
    const wrapper = mount(AScrollMenu, { attachTo: document.body });
    await nextTick();
    expect(wrapper.find(".a_scroll_menu__link").text()).toBe("Props (21)");
  });
});
