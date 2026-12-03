import {
  nextTick,
} from "vue";
import {
  afterEach,
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import {
  setLanguage,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import ACalendar from "../ACalendar";

const wrappers = [];
const mountCalendar = (props = {}) => {
  const wrapper = mount(ACalendar, {
    props: { modelValue: "2026-03-10", ...props },
    attachTo: document.body,
  });
  wrappers.push(wrapper);
  return wrapper;
};

describe("ACalendar: language", () => {
  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    setLanguage("de");
  });

  it.each([
    ["de", "März 2026"],
    ["en", "March 2026"],
    ["fr", "mars 2026"],
    ["es", "marzo de 2026"],
  ])("%s: the title follows the language of the library", (language, expected) => {
    setLanguage(language);
    const wrapper = mountCalendar();
    expect(wrapper.get(".a_calendar__title").text()).toBe(expected);
  });

  it("the title changes when the language of the library changes", async() => {
    setLanguage("en");
    const wrapper = mountCalendar();
    expect(wrapper.get(".a_calendar__title").text()).toBe("March 2026");
    setLanguage("fr");
    await nextTick();
    expect(wrapper.get(".a_calendar__title").text()).toBe("mars 2026");
  });

  it("the prop locale wins over the language of the library", () => {
    setLanguage("en");
    const wrapper = mountCalendar({ locale: "fr" });
    expect(wrapper.get(".a_calendar__title").text()).toBe("mars 2026");
  });

  it("the prop locale of the week view wins over the language of the library", () => {
    setLanguage("en");
    const wrapper = mountCalendar({ locale: "de", view: "week" });
    expect(wrapper.get(".a_calendar__title").text()).toContain("März");
  });

  it("an empty locale falls back to the language of the library", () => {
    setLanguage("en");
    const wrapper = mountCalendar({ locale: "" });
    expect(wrapper.get(".a_calendar__title").text()).toBe("March 2026");
  });
});
