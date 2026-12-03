import {
  afterEach,
  describe,
  expect,
  it,
} from "vitest";

import AFiltersAPI, {
  additionFilters,
} from "../AFiltersAPI";
import ATranslationAPI from "../../ATranslation/compositionAPI/ATranslationAPI";

const FILTER_MODULES = import.meta.glob("../../filters/filter*.js", { eager: true });
const FILTERS = Object.fromEntries(Object.entries(FILTER_MODULES)
  .filter(([path]) => !path.includes("__tests__"))
  .map(([path, module]) => [path.split("/").pop().replace(".js", ""), module.default]));

const { setLanguage } = ATranslationAPI();

// A sample value for each filter
const SAMPLES = {
  filterBoolean: true,
  filterCapitalize: "aloha vue",
  filterCurrency: 1234.5,
  filterDate: "2026-12-03T10:05:00",
  filterDateRelative: "2026-03-10T11:55:00",
  filterDefaultForEmpty: "",
  filterDuration: 3725,
  filterEmail: "a@b.de",
  filterEscapeHtml: "<b>&</b>",
  filterFileSize: 2048,
  filterFloat: 1234.5678,
  filterInitials: "Anna Maria Schmidt",
  filterJson: { a: 1 },
  filterKeyValue: { a: 1, b: 2 },
  filterLimitTo: "x".repeat(50),
  filterLink: "aloha.de",
  filterList: ["a", "b"],
  filterLowerCase: "ALOHA",
  filterMask: "1234567890",
  filterNewlines: "a\nb",
  filterNumberCompact: 12345,
  filterPercent: 12.345,
  filterPropertyByValue: "a",
  filterSearchHighlight: "Aloha Vue",
  filterStripHtml: "<p>a</p>",
  filterTitleCase: "aloha vue",
  filterTruncateMiddle: "abcdefghijklmnopqrstuvwxyz",
  filterUpperCase: "aloha",
  filterValueByCondition: 5,
};

const NAMES = Object.keys(SAMPLES);

describe("AFiltersAPI", () => {
  afterEach(() => {
    setLanguage("de");
    Object.keys(additionFilters.value).forEach(key => {
      delete additionFilters.value[key];
    });
  });

  it("every filter of the library has a sample and a wrapper", () => {
    expect(Object.keys(FILTERS).sort()).toEqual([...NAMES].sort());
    const API = AFiltersAPI();
    NAMES.forEach(name => {
      expect(typeof API[name]).toBe("function");
    });
  });

  it.each(NAMES)("%s: the wrapper without options gives the same as the filter", name => {
    const API = AFiltersAPI();
    const NOW = { now: "2026-03-10T12:00:00" };
    // the filter with the same default "now" would differ by milliseconds
    const options = name === "filterDateRelative" ? NOW : undefined;
    expect(API[name](SAMPLES[name], options)).toEqual(FILTERS[name](SAMPLES[name], options));
  });

  it("filterBoolean: the defaults and the options", () => {
    const { filterBoolean } = AFiltersAPI();
    expect(filterBoolean(true)).toBe("_YES_");
    expect(filterBoolean(false)).toBe("_NO_");
    expect(filterBoolean(true, { trueValue: "ja" })).toBe("ja");
    expect(filterBoolean(false, { falseValue: "nein" })).toBe("nein");
  });

  it("filterCurrency: the suffix and the digits", () => {
    const { filterCurrency } = AFiltersAPI();
    expect(filterCurrency(10)).toContain("€");
    expect(filterCurrency(10, { suffix: "$" })).toContain("$");
    expect(filterCurrency(10, { digits: 0 })).not.toMatch(/[.,]\d/);
  });

  it("filterDefaultForEmpty: the default and the option", () => {
    const { filterDefaultForEmpty } = AFiltersAPI();
    expect(filterDefaultForEmpty("")).toBe("-");
    expect(filterDefaultForEmpty(undefined, { emptyValue: "n/a" })).toBe("n/a");
    expect(filterDefaultForEmpty("x")).toBe("x");
  });

  it("filterLimitTo: the limit and maxThreeDots", () => {
    const { filterLimitTo } = AFiltersAPI();
    expect(filterLimitTo("x".repeat(50)).length).toBeLessThanOrEqual(33);
    expect(filterLimitTo("abc defghij", { limit: 4 })).toBe("abc...");
    expect(filterLimitTo("abc defghij", { limit: 4, maxThreeDots: false })).toBe("abc ...");
    expect(filterLimitTo("abc", { limit: 4 })).toBe("abc");
  });

  it("filterList: html by default, plain text with a separator, all options reach the filter", () => {
    const { filterList } = AFiltersAPI();
    expect(filterList(["a", "b"])).toBe("<ul><li>a</li><li>b</li></ul>");
    expect(filterList(["a", "b"], { tag: "ol", listClass: "x" })).toBe(FILTERS.filterList(["a", "b"], { tag: "ol", listClass: "x" }));
    expect(filterList(["a", "b"], { isHtml: false })).toBe("a, b");
    expect(filterList(["a", "b"], { isHtml: false, separator: " | " })).toBe("a | b");
    expect(filterList(["a", "b", "c"], { isHtml: false, separator: ", ", lastSeparator: " and " })).toBe(FILTERS.filterList(["a", "b", "c"], { isHtml: false, separator: ", ", lastSeparator: " and " }));
    expect(filterList([], { defaultValue: "-" })).toBe("-");
    expect(filterList("no list", { defaultValue: "none" })).toBe("none");
    expect(filterList(["a", "b"], { separatorHtml: "<br>" })).toBe(FILTERS.filterList(["a", "b"], { separatorHtml: "<br>" }));
    expect(filterList([{ n: "a" }, { n: "b" }], { keyLabel: "n", isHtml: false })).toBe("a, b");
  });

  it("filterMask and filterInitials use the options", () => {
    const { filterInitials, filterMask } = AFiltersAPI();
    expect(filterMask("1234567890", { chars: 2, mask: "#" })).toContain("#");
    expect(filterInitials("Anna Maria Schmidt", { limit: 3 })).toBe("AMS");
    expect(filterInitials("anna maria", { isUppercase: false })).toBe("am");
  });

  it("filterDate: format and the language of the library", () => {
    const { filterDate } = AFiltersAPI();
    expect(filterDate("2026-12-03T10:05:00")).toBe("03.12.2026");
    expect(filterDate("2026-12-03T10:05:00", { format: "time" })).toBe("10:05");
    setLanguage("fr");
    expect(filterDate("2026-12-03T10:05:00", { format: "dddd" })).toBe("jeudi");
  });

  it("filterDate: the option locale wins over the language of the library", () => {
    const { filterDate } = AFiltersAPI();
    setLanguage("fr");
    expect(filterDate("2026-12-03T10:05:00", { format: "dddd", locale: "es" })).toBe("jueves");
  });

  it("filterDateRelative: the option locale and now", () => {
    const { filterDateRelative } = AFiltersAPI();
    const NOW = "2026-03-10T12:00:00";
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW, locale: "en" })).toBe("5 minutes ago");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW, locale: "de" })).toBe("vor 5 Minuten");
    setLanguage("en");
    expect(filterDateRelative("2026-03-10T11:55:00", { now: NOW })).toBe("5 minutes ago");
    expect(filterDateRelative("2026-03-09T12:00:00", { now: NOW, numeric: "always", locale: "en" })).toBe("1 day ago");
  });

  it("additionFilters are added to the result", () => {
    const double = value => value * 2;
    additionFilters.value.filterDouble = double;
    expect(AFiltersAPI().filterDouble).toBe(double);
  });

  it("additionFilters can replace a filter of the library", () => {
    additionFilters.value.filterUpperCase = () => "custom";
    expect(AFiltersAPI().filterUpperCase("a")).toBe("custom");
  });

  it("each call gives new wrappers but the same results", () => {
    expect(AFiltersAPI().filterUpperCase("a")).toBe(AFiltersAPI().filterUpperCase("a"));
  });
});
