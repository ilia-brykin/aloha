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
  ADatepicker,
} from "../../../index";

import {
  setI18n,
  setLanguage,
  updateTranslation,
} from "../../../ATranslation/compositionAPI/ATranslationAPI";

const LANGUAGES = ["ar", "de", "en", "es", "fr", "hr", "it", "nl", "pl", "ru", "uk"];

const MONTH_IN_DATE = {
  ar: "ديسمبر",
  de: "Dezember",
  en: "December",
  es: "diciembre",
  fr: "décembre",
  hr: "prosinca",
  it: "dicembre",
  nl: "december",
  pl: "grudnia",
  ru: "декабря",
  uk: "грудня",
};

const wrappers = [];

const mountDatepicker = (props = {}) => {
  const wrapper = mount(ADatepicker, {
    props: {
      id: "birthday",
      label: "Birthday",
      modelValue: undefined,
      format: "D MMMM YYYY",
      formatSave: "YYYY-MM-DD",
      ...props,
    },
    attachTo: document.body,
  });
  wrappers.push(wrapper);
  return wrapper;
};

const input = wrapper => wrapper.get("input").element;
const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};
const type = async(element, value) => {
  element.value = value;
  element.dispatchEvent(new Event("input", { bubbles: true }));
  await nextTick();
};
const enter = async element => {
  element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  await flush();
};

describe("ADatepicker: the names of the months in the language of the library", () => {
  beforeAll(() => {
    globalThis.ResizeObserver = globalThis.ResizeObserver || class {
      observe() {
      }
      unobserve() {
      }
      disconnect() {
      }
    };
  });

  beforeEach(async() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 2, 15));
    setI18n({});
    setLanguage("en");
    updateTranslation();
    await nextTick();
  });

  afterEach(async() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    setI18n({});
    setLanguage("de");
    updateTranslation();
    await nextTick();
  });

  it.each(LANGUAGES)("%s: the model is shown with the name of the month", async language => {
    setLanguage(language);
    updateTranslation();
    await nextTick();
    const wrapper = mountDatepicker({ modelValue: "2026-12-03" });
    await flush();
    expect(input(wrapper).value).toBe(`3 ${ MONTH_IN_DATE[language] } 2026`);
  });

  it.each(LANGUAGES)("%s: a typed text with the name of the month is saved as a day", async language => {
    setLanguage(language);
    updateTranslation();
    await nextTick();
    const wrapper = mountDatepicker();
    await flush();
    await type(input(wrapper), `5 ${ MONTH_IN_DATE[language] } 2026`);
    await enter(input(wrapper));
    expect(wrapper.emitted("update:modelValue").at(-1)).toEqual(["2026-12-05"]);
  });

  it("the language changes the shown text", async() => {
    const wrapper = mountDatepicker({ modelValue: "2026-12-03" });
    await flush();
    expect(input(wrapper).value).toBe("3 December 2026");
    setLanguage("de");
    updateTranslation();
    await flush();
    expect(input(wrapper).value).toBe("3 Dezember 2026");
  });

  it.each(LANGUAGES)("%s: the numeric format does not depend on the language", async language => {
    setLanguage(language);
    updateTranslation();
    await nextTick();
    const wrapper = mountDatepicker({ modelValue: "2026-12-03", format: "DD.MM.YYYY" });
    await flush();
    expect(input(wrapper).value).toBe("03.12.2026");
  });

  it("a text with an English name of the month is also read", async() => {
    setLanguage("de");
    updateTranslation();
    await nextTick();
    const wrapper = mountDatepicker();
    await flush();
    await type(input(wrapper), "5 December 2026");
    await enter(input(wrapper));
    expect(wrapper.emitted("update:modelValue").at(-1)).toEqual(["2026-12-05"]);
  });
});
