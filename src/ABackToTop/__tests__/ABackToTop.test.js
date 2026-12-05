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

import {
  setI18n,
  setLanguage,
  updateTranslation,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import ABackToTop from "../ABackToTop";

const wait = () => new Promise(resolve => setTimeout(resolve, 5));
const setScrollY = value => {
  Object.defineProperty(globalThis, "scrollY", { value, configurable: true, writable: true });
};
const scrollWindow = async value => {
  setScrollY(value);
  globalThis.dispatchEvent(new Event("scroll"));
  await wait();
  await nextTick();
};

describe("ABackToTop", () => {
  let wrapper;
  let scrollTo;

  beforeEach(async() => {
    setI18n({ en: { _A_BACK_TO_TOP_TITLE_: "Back to top" } });
    setLanguage("en");
    updateTranslation();
    await nextTick();
    vi.stubGlobal("requestAnimationFrame", cb => setTimeout(cb, 0));
    vi.stubGlobal("cancelAnimationFrame", id => clearTimeout(id));
    scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    setScrollY(0);
  });

  afterEach(() => {
    wrapper?.unmount();
    wrapper = undefined;
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  const create = async(props = {}, options = {}) => {
    wrapper = mount(ABackToTop, { props, attachTo: document.body, ...options });
    await nextTick();
    return wrapper;
  };

  it("is hidden at the top and shown after the offset", async() => {
    await create({ offset: 100 });
    expect(wrapper.find(".a_back_to_top").exists()).toBe(false);
    await scrollWindow(100);
    expect(wrapper.find(".a_back_to_top").exists()).toBe(false);
    await scrollWindow(101);
    expect(wrapper.find(".a_back_to_top").exists()).toBe(true);
    await scrollWindow(0);
    expect(wrapper.find(".a_back_to_top").exists()).toBe(false);
  });

  it("is visible at the start when the page is already scrolled", async() => {
    setScrollY(500);
    await create();
    expect(wrapper.find(".a_back_to_top").exists()).toBe(true);
  });

  it("emits change", async() => {
    await create({ offset: 10 });
    await scrollWindow(50);
    await scrollWindow(0);
    expect(wrapper.emitted("change")).toEqual([[true], [false]]);
  });

  it("button has the title and the screen reader text, the placement class", async() => {
    await create({ offset: 10, placement: "bottom-start" });
    await scrollWindow(50);
    expect(wrapper.find(".a_back_to_top").classes()).toContain("a_back_to_top_bottom-start");
    expect(wrapper.find(".a_sr_only").text()).toBe("Back to top");
  });

  it("click scrolls the window to the top and emits click", async() => {
    await create({ offset: 10 });
    await scrollWindow(50);
    await wrapper.find("button").trigger("click");
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(wrapper.emitted("click")).toHaveLength(1);
  });

  it("reduced motion: behavior auto", async() => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    await create({ offset: 10 });
    await scrollWindow(50);
    await wrapper.find("button").trigger("click");
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });

  it("scrollContainer: listens to the container and scrolls it", async() => {
    document.body.innerHTML = "<div id=\"box\"></div>";
    const BOX = document.getElementById("box");
    BOX.scrollTo = vi.fn();
    BOX.scrollTop = 0;
    await create({ offset: 10, scrollContainer: "#box" });
    expect(wrapper.find(".a_back_to_top").exists()).toBe(false);
    BOX.scrollTop = 200;
    BOX.dispatchEvent(new Event("scroll"));
    await wait();
    await nextTick();
    expect(wrapper.find(".a_back_to_top").exists()).toBe(true);
    await wrapper.find("button").trigger("click");
    expect(BOX.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("exposes scrollToTop and isVisible", async() => {
    await create();
    wrapper.vm.scrollToTop();
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(wrapper.vm.isVisible).toBe(false);
  });

  it("removes the scroll listener on unmount", async() => {
    const REMOVE = vi.spyOn(globalThis, "removeEventListener");
    await create();
    wrapper.unmount();
    wrapper = undefined;
    expect(REMOVE).toHaveBeenCalledWith("scroll", expect.any(Function));
    REMOVE.mockRestore();
  });

  it("buttonClass", async() => {
    await create({ offset: 10, buttonClass: "a_btn a_btn_primary" });
    await scrollWindow(50);
    expect(wrapper.find("button").classes()).toContain("a_btn_primary");
  });
});
