import {
  h,
  nextTick,
} from "vue";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import {
  setI18n,
  setLanguage,
  updateTranslation,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import ABadge from "../ABadge";

describe("ABadge", () => {
  beforeEach(async() => {
    setI18n({ en: { _UNREAD_: "{{ count }} unread messages", _NEW_: "New" } });
    setLanguage("en");
    updateTranslation();
    await nextTick();
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders text with the color and pill classes", () => {
    const wrapper = mount(ABadge, { props: { text: "_NEW_", color: "success", isPill: true } });
    expect(wrapper.element.tagName).toBe("SPAN");
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["a_badge", "a_badge_success", "a_pill_rounded"]));
    expect(wrapper.text()).toBe("New");
  });

  it("renders a custom tag", () => {
    const wrapper = mount(ABadge, { props: { text: "x", tag: "strong" } });
    expect(wrapper.element.tagName).toBe("STRONG");
  });

  it("count: shows the number and max+", () => {
    expect(mount(ABadge, { props: { count: 5 } }).text()).toBe("5");
    expect(mount(ABadge, { props: { count: 120 } }).text()).toBe("99+");
    expect(mount(ABadge, { props: { count: 120, max: 999 } }).text()).toBe("120");
    expect(mount(ABadge, { props: { count: "7" } }).text()).toBe("7");
  });

  it("count 0 is hidden unless showZero", () => {
    expect(mount(ABadge, { props: { count: 0 } }).find(".a_badge").exists()).toBe(false);
    expect(mount(ABadge, { props: { count: 0, showZero: true } }).text()).toBe("0");
  });

  it("without text and count nothing is rendered", () => {
    expect(mount(ABadge).find(".a_badge").exists()).toBe(false);
  });

  it("isDot: renders an empty round badge even without text", () => {
    const wrapper = mount(ABadge, { props: { isDot: true, color: "danger", count: 5 } });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["a_badge_dot", "a_pill_rounded"]));
    expect(wrapper.text()).toBe("");
  });

  it("textScreenReader: visible text is aria-hidden, the screen reader text gets count", () => {
    const wrapper = mount(ABadge, { props: { count: 3, textScreenReader: "_UNREAD_" } });
    const VISIBLE = wrapper.find("span[aria-hidden]");
    expect(VISIBLE.attributes("aria-hidden")).toBe("true");
    expect(VISIBLE.text()).toBe("3");
    expect(wrapper.find(".a_sr_only").text()).toBe("3 unread messages");
  });

  it("a dot with a screen reader text", () => {
    const wrapper = mount(ABadge, { props: { isDot: true, textScreenReader: "_NEW_" } });
    expect(wrapper.find(".a_sr_only").text()).toBe("New");
  });

  it("default slot: wraps the content and floats the badge", () => {
    const wrapper = mount(ABadge, {
      props: { count: 3, placement: "bottom-start" },
      slots: { default: () => h("button", { id: "anchor" }, "Mail") },
    });
    expect(wrapper.classes()).toContain("a_badge_wrapper");
    expect(wrapper.find("#anchor").exists()).toBe(true);
    const BADGE = wrapper.find(".a_badge");
    expect(BADGE.classes()).toEqual(expect.arrayContaining(["a_badge_floating", "a_badge_floating_bottom-start"]));
    expect(BADGE.text()).toBe("3");
  });

  it("the content is rendered even when the badge is hidden", () => {
    const wrapper = mount(ABadge, {
      props: { count: 0 },
      slots: { default: () => h("button", { id: "anchor" }, "Mail") },
    });
    expect(wrapper.find("#anchor").exists()).toBe(true);
    expect(wrapper.find(".a_badge").exists()).toBe(false);
  });

  it("slot badge replaces the content and gets label and count", () => {
    const wrapper = mount(ABadge, {
      props: { count: 150 },
      slots: { badge: ({ label, count }) => h("i", `${ label }/${ count }`) },
    });
    expect(wrapper.find("i").text()).toBe("99+/150");
  });

  it("plugin default for color", async() => {
    const { componentsPluginOptions } = await import("../../plugins/AComponentsPlugin");
    componentsPluginOptions.ABadge = { props: { color: "info" } };
    try {
      const wrapper = mount(ABadge, { props: { text: "x" } });
      expect(wrapper.classes()).toContain("a_badge_info");
    } finally {
      delete componentsPluginOptions.ABadge;
    }
  });
});
