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

import AAlert from "../../AAlert/AAlert";
import AButton from "../../AButton/AButton";
import ADisclosure from "../../ADisclosure/ADisclosure";
import AElement from "../../AElement/AElement";
import ALink from "../../ALink/ALink";
import AShowMore from "../../AShowMore/AShowMore";

import {
  isMobileWidth,
} from "../../compositionAPI/AMobileAPI";
import {
  setI18n,
  setLanguage,
  toggleTranslate,
  updateTranslation,
} from "../compositionAPI/ATranslationAPI";

const wrappers = [];
const create = (component, props, slots) => {
  const wrapper = mount(component, { props, slots });
  wrappers.push(wrapper);
  return wrapper;
};
const components = [AElement, AButton, ALink, AAlert, ADisclosure, AShowMore];
const contentProps = (component, text) => component === ADisclosure ?
  { textLess: text, textMore: text }
: { text };

beforeEach(() => {
  setI18n({
    en: { _PRESENT_: "Translated content for the example", _EMPTY_: "", _ZERO_: 0 },
    de: {},
  });
  setLanguage("en");
  toggleTranslate(true);
  updateTranslation();
  isMobileWidth.value = false;
});

afterEach(() => {
  wrappers.splice(0).forEach(wrapper => wrapper.unmount());
  setI18n({});
  updateTranslation();
  isMobileWidth.value = undefined;
  vi.unstubAllGlobals();
});

describe.each(components)("$name translation visibility", component => {
  it("preserves fallback by default and removes the entire root when enabled", async() => {
    const wrapper = create(component, {
      ...contentProps(component, "_MISSING_"),
      isVisible: true,
      iconLeft: "<svg></svg>",
    });
    expect(wrapper.find(".a_element, .a_alert__parent, .a_show_more").exists()).toBe(true);
    await wrapper.setProps({ hideWithoutTranslation: true });
    expect(wrapper.html()).toBe("");
    await wrapper.setProps(contentProps(component, "_PRESENT_"));
    expect(wrapper.text()).toContain("Translated content");
    setLanguage("de");
    await nextTick();
    expect(wrapper.html()).toBe("");
  });

  it("hides empty translations, including icons and slots, but keeps literal content", async() => {
    const wrapper = create(component, {
      ...contentProps(component, "_EMPTY_"),
      hideWithoutTranslation: true,
      isVisible: true,
    }, { default: "Custom slot" });
    expect(wrapper.html()).toBe("");
    await wrapper.setProps(contentProps(component, "Literal content"));
    expect(wrapper.text()).toContain("Literal content");
  });
});

it("keeps slot-only buttons and checks responsive content and accessible names", async() => {
  const wrapper = create(AButton, { hideWithoutTranslation: true }, { default: "Save" });
  expect(wrapper.get("button").text()).toBe("Save");
  await wrapper.setProps({ text: { desktop: "_PRESENT_", mobile: "_MISSING_" }, html: "_MISSING_" });
  expect(wrapper.get("button").text()).toContain("Translated content");
  isMobileWidth.value = true;
  await nextTick();
  expect(wrapper.html()).toBe("");
  await wrapper.setProps({ text: "_PRESENT_", ariaLabel: "_MISSING_" });
  expect(wrapper.html()).toBe("");
  await wrapper.setProps({ ariaLabel: "Save" });
  expect(wrapper.get("button").exists()).toBe(true);
});

it("checks both disclosure states before showing its toggle", async() => {
  const wrapper = create(ADisclosure, {
    textLess: "_PRESENT_", textMore: "_MISSING_", hideWithoutTranslation: true,
  });
  expect(wrapper.html()).toBe("");
  await wrapper.setProps({ textMore: "_PRESENT_" });
  expect(wrapper.find("button").exists()).toBe(true);
});

it.each(["html", "safeHtml"])("hides alert markup for missing %s and respects text precedence", async prop => {
  const wrapper = create(AAlert, { [prop]: "_MISSING_", isVisible: true, hideWithoutTranslation: true });
  expect(wrapper.html()).toBe("");
  await wrapper.setProps({ text: "_PRESENT_" });
  expect(wrapper.text()).toContain("Translated content");
});

it("reconnects height observation when translated show-more content appears", async() => {
  const observe = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal("ResizeObserver", class {
    observe = observe;
    disconnect = disconnect;
  });
  const wrapper = create(AShowMore, { text: "_MISSING_", hideWithoutTranslation: true });
  expect(observe).not.toHaveBeenCalled();
  await wrapper.setProps({ text: "_PRESENT_" });
  expect(observe).toHaveBeenCalledOnce();
  await wrapper.setProps({ text: "_MISSING_" });
  expect(disconnect).toHaveBeenCalledOnce();
});

it("translates show-more content before applying text-length", () => {
  const wrapper = create(AShowMore, { text: "_PRESENT_", textLength: 12, hideWithoutTranslation: true });
  expect(wrapper.text()).toContain("Translated…");
  expect(wrapper.text()).not.toContain("_PRESENT_");
});
