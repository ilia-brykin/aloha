import {
  nextTick,
} from "vue";
import {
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

import AGet from "../AGet";

const text = props => mount(AGet, { props }).text();

describe("AGet", () => {
  beforeEach(async() => {
    setI18n({ en: { _YES_: "Yes", _NO_: "No" } });
    setLanguage("en");
    updateTranslation();
    await nextTick();
  });

  it("gets a value by a string or an array path", () => {
    const DATA = { a: [{ b: "x" }] };
    expect(text({ data: DATA, keyLabel: "a[0].b" })).toBe("x");
    expect(text({ data: DATA, keyLabel: ["a", 0, "b"] })).toBe("x");
  });

  it("defaultValue and replacedWithDefault", () => {
    expect(text({ data: {}, keyLabel: "a", defaultValue: "-" })).toBe("-");
    expect(text({ data: { a: "" }, keyLabel: "a", defaultValue: "-", replacedWithDefault: ["", 0] })).toBe("-");
    expect(text({ data: { a: 0 }, keyLabel: "a", defaultValue: "-", replacedWithDefault: ["", 0] })).toBe("-");
    expect(text({ data: { a: 5 }, keyLabel: "a", defaultValue: "-", replacedWithDefault: ["", 0] })).toBe("5");
  });

  it("tag", () => {
    expect(mount(AGet, { props: { data: {}, keyLabel: "a", tag: "strong" } }).element.tagName).toBe("STRONG");
  });

  it("one filter with parameters", () => {
    expect(text({ data: { a: 3145728 }, keyLabel: "a", filter: "fileSize", filterParameters: { units: "mb" } })).toContain("3");
    expect(text({ data: { a: true }, keyLabel: "a", filter: "boolean" })).toBe("Yes");
    expect(text({ data: { a: false }, keyLabel: "a", filter: "boolean", filterParameters: { falseValue: "nope" } })).toBe("nope");
  });

  it("several filters are applied one after another", () => {
    expect(text({ data: { a: "hello world" }, keyLabel: "a", filter: ["upperCase", "limitTo"], filterParameters: [undefined, { limit: 5 }] })).toBe("HELLO...");
    expect(text({ data: { a: "hello world" }, keyLabel: "a", filter: [{ name: "upperCase" }, { name: "limitTo", parameters: { limit: 5 } }] })).toBe(text({ data: { a: "hello world" }, keyLabel: "a", filter: ["upperCase", "limitTo"], filterParameters: [undefined, { limit: 5 }] }));
  });

  it("an unknown filter is skipped with a warning", () => {
    const WARN = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(text({ data: { a: "x" }, keyLabel: "a", filter: ["unknown"] })).toBe("x");
    WARN.mockRestore();
  });
});
