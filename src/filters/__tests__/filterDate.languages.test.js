import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  setLanguage,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import filterDate from "../filterDate";

const LANGUAGES = ["ar", "de", "en", "es", "fr", "hr", "it", "nl", "pl", "ru", "uk"];

// Thursday, 3 December 2026
const FULL_DATE = {
  ar: "الخميس, 03. ديسمبر 2026, 10:05",
  de: "Donnerstag, 03. Dezember 2026, 10:05",
  en: "Thursday, 03. December 2026, 10:05",
  es: "jueves, 03. diciembre 2026, 10:05",
  fr: "jeudi, 03. décembre 2026, 10:05",
  hr: "četvrtak, 03. prosinca 2026, 10:05",
  it: "giovedì, 03. dicembre 2026, 10:05",
  nl: "donderdag, 03. december 2026, 10:05",
  pl: "czwartek, 03. grudnia 2026, 10:05",
  ru: "четверг, 03. декабря 2026, 10:05",
  uk: "четвер, 03. грудня 2026, 10:05",
};

describe("filterDate: languages", () => {
  beforeEach(() => {
    setLanguage("de");
  });
  afterEach(() => {
    setLanguage("de");
  });

  it.each(LANGUAGES)("%s: fullDate uses the current language of the library", language => {
    setLanguage(language);
    expect(filterDate("2026-12-03T10:05", { format: "fullDate" })).toBe(FULL_DATE[language]);
  });

  it.each(LANGUAGES)("%s: the option locale is stronger than the current language", language => {
    setLanguage("de");
    expect(filterDate("2026-12-03T10:05", { format: "fullDate", locale: language })).toBe(FULL_DATE[language]);
  });

  it.each(LANGUAGES)("%s: the formats with numbers do not depend on the language", language => {
    setLanguage(language);
    expect(filterDate("2026-12-03T10:05:09")).toBe("03.12.2026");
    expect(filterDate("2026-12-03T10:05:09", { format: "datetime" })).toBe("03.12.2026 10:05");
    expect(filterDate("2026-12-03T10:05:09", { format: "time" })).toBe("10:05");
    expect(filterDate("2026-12-03T10:05:09", { format: "timeWithSeconds" })).toBe("10:05:09");
  });

  it.each(LANGUAGES)("%s: an own format with the names of the month and the day", language => {
    setLanguage(language);
    const TEXT = filterDate("2026-12-03", { format: "dddd, D MMMM YYYY" });
    expect(TEXT).toContain("3");
    expect(TEXT).toContain("2026");
    expect(TEXT.length).toBeGreaterThan(12);
    expect(TEXT).toBe(filterDate("2026-12-03", { format: "dddd, D MMMM YYYY", locale: language }));
  });

  it("the language changes the output at once", () => {
    expect(filterDate("2026-12-03", { format: "MMMM" })).toBe("Dezember");
    setLanguage("en");
    expect(filterDate("2026-12-03", { format: "MMMM" })).toBe("December");
    setLanguage("fr");
    expect(filterDate("2026-12-03", { format: "MMMM" })).toBe("décembre");
    setLanguage("ru");
    expect(filterDate("2026-12-03", { format: "MMMM" })).toBe("декабрь");
  });

  it("all 12 months in German", () => {
    const EXPECTED = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
    EXPECTED.forEach((name, month) => {
      expect(filterDate(new Date(2026, month, 10), { format: "MMMM" })).toBe(name);
    });
  });

  it("all 12 months in English", () => {
    const EXPECTED = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    EXPECTED.forEach((name, month) => {
      expect(filterDate(new Date(2026, month, 10), { format: "MMMM", locale: "en" })).toBe(name);
      expect(filterDate(new Date(2026, month, 10), { format: "MMM", locale: "en" })).toBe(name.slice(0, 3));
    });
  });

  it("all 7 days in German", () => {
    const EXPECTED = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
    EXPECTED.forEach((name, index) => {
      expect(filterDate(new Date(2026, 10, 29 + index), { format: "dddd" })).toBe(name);
    });
  });

  it("all 7 days in English", () => {
    const EXPECTED = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    EXPECTED.forEach((name, index) => {
      expect(filterDate(new Date(2026, 10, 29 + index), { format: "dddd", locale: "en" })).toBe(name);
    });
  });
});

describe("filterDate: input", () => {
  it.each([null, undefined, ""])("%s gives an empty text", value => {
    expect(filterDate(value)).toBe("");
    expect(filterDate(value, { format: "fullDate" })).toBe("");
  });

  it.each(["abc", "a123", "12a3", "2026-13-45", "2026-02-30", "text", "--"])("an invalid string %s is returned unchanged", value => {
    expect(filterDate(value)).toBe(value);
  });

  it("an invalid Date is returned unchanged", () => {
    const INVALID = new Date(NaN);
    expect(filterDate(INVALID)).toBe(INVALID);
  });

  it("a Date", () => {
    expect(filterDate(new Date(2026, 11, 3, 10, 5))).toBe("03.12.2026");
    expect(filterDate(new Date(2026, 11, 3, 10, 5), { format: "datetime" })).toBe("03.12.2026 10:05");
  });

  it("a timestamp", () => {
    expect(filterDate(new Date(2026, 11, 3, 10, 5).getTime(), { format: "datetime" })).toBe("03.12.2026 10:05");
    expect(filterDate(0, { format: "YYYY" })).toMatch(/^19(69|70)$/);
  });

  it.each([
    ["2026-12-03", "date", "03.12.2026"],
    ["2026-12-03T23:59:59", "date", "03.12.2026"],
    ["2026-12-03T00:00:00", "date", "03.12.2026"],
    ["2026-12-03T10:05", "datetime", "03.12.2026 10:05"],
    ["2026-12-03 10:05", "datetime", "03.12.2026 10:05"],
    ["2026-12-03T10:05:09", "time", "10:05"],
    ["2026-12-03T10:05:09", "timeWithSeconds", "10:05:09"],
    ["2026-12-03T00:00:00", "time", "00:00"],
    ["2026-12-03T23:59:59", "timeWithSeconds", "23:59:59"],
    ["2026-01-01", "YYYY-MM-DD", "2026-01-01"],
    ["2026-01-01", "D.M.YY", "1.1.26"],
    ["2026-12-31", "DDD", "365"],
    ["2026-12-31", "[Q]Q YYYY", "Q4 2026"],
    ["2026-12-03", "", ""],
  ])("%s as %s is %s", (value, format, expected) => {
    expect(filterDate(value, { format })).toBe(expected);
  });

  it("an unknown name of a format is used as a format", () => {
    expect(filterDate("2026-12-03", { format: "YYYY/MM" })).toBe("2026/12");
  });

  it("a date without an offset is the local day (no shift by the time zone)", () => {
    for (let month = 0; month < 12; month++) {
      const MM = String(month + 1).padStart(2, "0");
      expect(filterDate(`2026-${ MM }-15`, { format: "DD.MM.YYYY" })).toBe(`15.${ MM }.2026`);
      expect(filterDate(`2026-${ MM }-01`, { format: "DD.MM.YYYY" })).toBe(`01.${ MM }.2026`);
    }
  });

  it("the first and the last day of a year", () => {
    expect(filterDate("2026-01-01")).toBe("01.01.2026");
    expect(filterDate("2026-12-31")).toBe("31.12.2026");
    expect(filterDate("2024-02-29")).toBe("29.02.2024");
  });

  it("a string with an offset is shown in the local time", () => {
    const TEXT = "2026-12-03T10:05:00Z";
    expect(filterDate(TEXT, { format: "datetime" })).toBe(
      `${ String(new Date(TEXT).getDate()).padStart(2, "0") }.12.2026 ${ String(new Date(TEXT).getHours()).padStart(2, "0") }:${ String(new Date(TEXT).getMinutes()).padStart(2, "0") }`,
    );
  });

  it("another string that Date can read", () => {
    expect(filterDate("Dec 3, 2026 10:05", { format: "datetime" })).toBe("03.12.2026 10:05");
  });
});
