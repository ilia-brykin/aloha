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

describe("ADatepicker: the prop locale and the language of the library", () => {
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

  it("the prop locale wins over the language of the library", async() => {
    setLanguage("en");
    updateTranslation();
    const wrapper = mountDatepicker({ modelValue: "2026-12-03", locale: "ru" });
    await flush();
    expect(input(wrapper).value).toBe(`3 ${ MONTH_IN_DATE.ru } 2026`);
  });

  it("without the prop locale the language of the library is used", async() => {
    setLanguage("fr");
    updateTranslation();
    const wrapper = mountDatepicker({ modelValue: "2026-12-03" });
    await flush();
    expect(input(wrapper).value).toBe(`3 ${ MONTH_IN_DATE.fr } 2026`);
  });

  it("an empty prop locale falls back to the language of the library", async() => {
    setLanguage("es");
    updateTranslation();
    const wrapper = mountDatepicker({ modelValue: "2026-12-03", locale: "" });
    await flush();
    expect(input(wrapper).value).toBe(`3 ${ MONTH_IN_DATE.es } 2026`);
  });

  it("a typed text is read in the prop locale", async() => {
    setLanguage("en");
    updateTranslation();
    const wrapper = mountDatepicker({ locale: "de" });
    await flush();
    await type(input(wrapper), "3 Dezember 2026");
    await enter(input(wrapper));
    expect(wrapper.emitted("update:modelValue").pop()[0]).toBe("2026-12-03");
  });

  it("a typed text is read in the language of the library", async() => {
    setLanguage("pl");
    updateTranslation();
    const wrapper = mountDatepicker();
    await flush();
    await type(input(wrapper), `3 ${ MONTH_IN_DATE.pl } 2026`);
    await enter(input(wrapper));
    expect(wrapper.emitted("update:modelValue").pop()[0]).toBe("2026-12-03");
  });
});
