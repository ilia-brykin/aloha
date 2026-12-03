import {
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  LANGUAGES,
  useLanguage,
  useTimeZone,
} from "./utilsDate.helpers";
import {
  formatDate,
  getIsoWeek,
} from "../utilsDate";

// the names are English unless a test says otherwise
useLanguage("en");

// Thursday, 3 December 2026 (created in the test, so the time zone of the test is used)
let DATE;
const createDate = () => new Date(2026, 11, 3, 10, 5, 9, 7);

describe("formatDate: tokens", () => {
  useTimeZone("UTC");
  beforeEach(() => {
    DATE = createDate();
  });

  it.each([
    ["YYYY", "2026"],
    ["YY", "26"],
    ["M", "12"],
    ["MM", "12"],
    ["D", "3"],
    ["DD", "03"],
    ["DDD", "337"],
    ["DDDD", "337"],
    ["d", "4"],
    ["E", "4"],
    ["H", "10"],
    ["HH", "10"],
    ["h", "10"],
    ["hh", "10"],
    ["k", "10"],
    ["kk", "10"],
    ["m", "5"],
    ["mm", "05"],
    ["s", "9"],
    ["ss", "09"],
    ["S", "0"],
    ["SS", "00"],
    ["SSS", "007"],
    ["SSSS", "0070"],
    ["SSSSSSSSS", "007000000"],
    ["A", "AM"],
    ["a", "am"],
    ["Q", "4"],
    ["W", "49"],
    ["WW", "49"],
    ["GGGG", "2026"],
    ["GG", "26"],
    ["Z", "+00:00"],
    ["ZZ", "+0000"],
  ])("token %s", (token, expected) => {
    expect(formatDate(DATE, token)).toBe(expected);
  });

  it("X is the timestamp in seconds, x in milliseconds", () => {
    expect(formatDate(DATE, "X")).toBe(String(Math.floor(DATE.getTime() / 1000)));
    expect(formatDate(DATE, "x")).toBe(String(DATE.getTime()));
  });

  it("the default format is ISO 8601 with the offset", () => {
    expect(formatDate(DATE)).toBe("2026-12-03T10:05:09+00:00");
  });

  it("text in square brackets stays", () => {
    expect(formatDate(DATE, "YYYY-MM-DD[T]HH:mm:ss")).toBe("2026-12-03T10:05:09");
    expect(formatDate(DATE, "[Today is] dddd")).toBe("Today is Thursday");
    expect(formatDate(DATE, "[YYYY] YYYY")).toBe("YYYY 2026");
    expect(formatDate(DATE, "[]")).toBe("");
  });

  it("other characters stay", () => {
    expect(formatDate(DATE, "DD.MM.YYYY, HH:mm")).toBe("03.12.2026, 10:05");
    expect(formatDate(DATE, "DD/MM/YYYY – HH·mm")).toBe("03/12/2026 – 10·05");
    expect(formatDate(DATE, "")).toBe("");
    expect(formatDate(DATE, "ñ ü ! ? / – 123")).toBe("ñ ü ! ? / – 123");
  });

  it("a token several times", () => {
    expect(formatDate(DATE, "YYYY YYYY HH HH")).toBe("2026 2026 10 10");
  });

  it("tokens next to each other", () => {
    expect(formatDate(DATE, "YYYYMMDD")).toBe("20261203");
    expect(formatDate(DATE, "YYYYMMDD[T]HHmmss")).toBe("20261203T100509");
  });

  it("12 hours", () => {
    expect(formatDate(new Date(2026, 0, 1, 0, 0), "h:mm A")).toBe("12:00 AM");
    expect(formatDate(new Date(2026, 0, 1, 0, 30), "hh:mm a")).toBe("12:30 am");
    expect(formatDate(new Date(2026, 0, 1, 11, 59), "h:mm A")).toBe("11:59 AM");
    expect(formatDate(new Date(2026, 0, 1, 12, 0), "h:mm A")).toBe("12:00 PM");
    expect(formatDate(new Date(2026, 0, 1, 13, 5), "hh:mm a")).toBe("01:05 pm");
    expect(formatDate(new Date(2026, 0, 1, 23, 59), "h:mm A")).toBe("11:59 PM");
  });

  it("24 hours (k)", () => {
    expect(formatDate(new Date(2026, 0, 1, 0, 0), "kk:mm")).toBe("24:00");
    expect(formatDate(new Date(2026, 0, 1, 0, 0), "k")).toBe("24");
    expect(formatDate(new Date(2026, 0, 1, 1, 0), "kk")).toBe("01");
  });

  it("the year with fewer than 4 digits", () => {
    const DATE_SMALL = new Date(2000, 0, 1);
    DATE_SMALL.setFullYear(99);
    expect(formatDate(DATE_SMALL, "YYYY")).toBe("0099");
    expect(formatDate(DATE_SMALL, "YY")).toBe("99");
    const DATE_ZERO = new Date(2000, 0, 1);
    DATE_ZERO.setFullYear(5);
    expect(formatDate(DATE_ZERO, "YYYY-MM-DD")).toBe("0005-01-01");
  });

  it.each([
    [2000, "00"], [2001, "01"], [2099, "99"], [1999, "99"], [2100, "00"],
  ])("YY of %s", (year, expected) => {
    expect(formatDate(new Date(year, 5, 15), "YY")).toBe(expected);
  });

  it.each([
    [0, "A"], [11, "A"], [12, "P"], [23, "P"],
  ])("A and a at %s o'clock", (hour, letter) => {
    expect(formatDate(new Date(2026, 0, 1, hour), "A")).toBe(`${ letter }M`);
    expect(formatDate(new Date(2026, 0, 1, hour), "a")).toBe(`${ letter.toLowerCase() }m`);
  });

  it("milliseconds are cut and padded", () => {
    expect(formatDate(new Date(2026, 0, 1, 0, 0, 0, 123), "S")).toBe("1");
    expect(formatDate(new Date(2026, 0, 1, 0, 0, 0, 123), "SS")).toBe("12");
    expect(formatDate(new Date(2026, 0, 1, 0, 0, 0, 123), "SSS")).toBe("123");
    expect(formatDate(new Date(2026, 0, 1, 0, 0, 0, 123), "SSSS")).toBe("1230");
    expect(formatDate(new Date(2026, 0, 1, 0, 0, 0, 5), "SSS")).toBe("005");
    expect(formatDate(new Date(2026, 0, 1, 0, 0, 0, 999), "SS")).toBe("99");
  });
});

describe("formatDate: input", () => {
  useTimeZone("UTC");
  beforeEach(() => {
    DATE = createDate();
  });

  it.each([null, undefined, "", "garbage", NaN, new Date(NaN), {}, [], true])("invalid value %s gives an empty text", value => {
    expect(formatDate(value, "YYYY")).toBe("");
  });

  it("a timestamp", () => {
    expect(formatDate(0, "YYYY-MM-DD HH:mm")).toBe("1970-01-01 00:00");
    expect(formatDate(Date.UTC(2026, 11, 3, 10, 5), "YYYY-MM-DD HH:mm")).toBe("2026-12-03 10:05");
    expect(formatDate(-86400000, "YYYY-MM-DD")).toBe("1969-12-31");
  });

  it("an ISO string", () => {
    expect(formatDate("2026-12-03", "DD.MM.YYYY")).toBe("03.12.2026");
    expect(formatDate("2026-12-03T10:05", "HH:mm")).toBe("10:05");
    expect(formatDate("2026-12-03T10:05:09.123", "HH:mm:ss.SSS")).toBe("10:05:09.123");
  });

  it("the date is not changed", () => {
    const COPY = new Date(DATE.getTime());
    formatDate(COPY, "YYYY");
    expect(COPY.getTime()).toBe(DATE.getTime());
  });

  it("an object with toDate()", () => {
    expect(formatDate({ toDate: () => new Date(2026, 0, 2) }, "YYYY-MM-DD")).toBe("2026-01-02");
  });
});

describe("formatDate: week, day of the year, quarter", () => {
  useTimeZone("UTC");

  it.each([
    ["2020-12-28", 53, 2020],
    ["2020-12-31", 53, 2020],
    ["2021-01-01", 53, 2020],
    ["2021-01-03", 53, 2020],
    ["2021-01-04", 1, 2021],
    ["2021-12-31", 52, 2021],
    ["2022-01-02", 52, 2021],
    ["2022-01-03", 1, 2022],
    ["2024-12-29", 52, 2024],
    ["2024-12-30", 1, 2025],
    ["2024-12-31", 1, 2025],
    ["2025-01-01", 1, 2025],
    ["2026-01-01", 1, 2026],
    ["2026-12-28", 53, 2026],
    ["2026-12-31", 53, 2026],
    ["2027-01-01", 53, 2026],
    ["2027-01-04", 1, 2027],
    ["2015-12-31", 53, 2015],
    ["2016-01-03", 53, 2015],
    ["2016-01-04", 1, 2016],
    ["2026-03-10", 11, 2026],
  ])("the ISO week of %s is %s of %s", (day, week, year) => {
    expect(formatDate(day, "W")).toBe(String(week));
    expect(formatDate(day, "WW")).toBe(String(week).padStart(2, "0"));
    expect(formatDate(day, "GGGG")).toBe(String(year));
    expect(getIsoWeek(day)).toBe(week);
  });

  it("getIsoWeek of an invalid value", () => {
    expect(getIsoWeek("garbage")).toBeNaN();
    expect(getIsoWeek(null)).toBeNaN();
  });

  it.each([
    ["2026-01-01", 1],
    ["2026-02-28", 59],
    ["2026-03-01", 60],
    ["2026-12-31", 365],
    ["2024-02-29", 60],
    ["2024-03-01", 61],
    ["2024-12-31", 366],
  ])("the day of the year of %s is %s", (day, number) => {
    expect(formatDate(day, "DDD")).toBe(String(number));
    expect(formatDate(day, "DDDD")).toBe(String(number).padStart(3, "0"));
  });

  it.each([
    [1, 1], [2, 1], [3, 1], [4, 2], [5, 2], [6, 2], [7, 3], [8, 3], [9, 3], [10, 4], [11, 4], [12, 4],
  ])("the quarter of month %s is %s", (month, quarter) => {
    expect(formatDate(new Date(2026, month - 1, 15), "Q")).toBe(String(quarter));
  });

  it("the day of the week", () => {
    const EXPECTED = ["0", "1", "2", "3", "4", "5", "6"];
    // 2026-11-29 is a Sunday
    for (let day = 0; day < 7; day++) {
      expect(formatDate(new Date(2026, 10, 29 + day), "d")).toBe(EXPECTED[day]);
      expect(formatDate(new Date(2026, 10, 29 + day), "E")).toBe(String(day || 7));
    }
  });
});

const EXPECTED_FULL = {
  ar: "الخميس, 03. ديسمبر 2026",
  de: "Donnerstag, 03. Dezember 2026",
  en: "Thursday, 03. December 2026",
  es: "jueves, 03. diciembre 2026",
  fr: "jeudi, 03. décembre 2026",
  hr: "četvrtak, 03. prosinca 2026",
  it: "giovedì, 03. dicembre 2026",
  nl: "donderdag, 03. december 2026",
  pl: "czwartek, 03. grudnia 2026",
  ru: "четверг, 03. декабря 2026",
  uk: "четвер, 03. грудня 2026",
};

// The month without a day (the heading of a calendar)
const EXPECTED_MONTH = {
  ar: "ديسمبر",
  de: "Dezember",
  en: "December",
  es: "diciembre",
  fr: "décembre",
  hr: "prosinac",
  it: "dicembre",
  nl: "december",
  pl: "grudzień",
  ru: "декабрь",
  uk: "грудень",
};

describe("formatDate: the names in all languages of the library", () => {
  useTimeZone("UTC");

  it.each(LANGUAGES)("%s: full date", language => {
    expect(formatDate("2026-12-03T10:05", "dddd, DD. MMMM YYYY", { locale: language })).toBe(EXPECTED_FULL[language]);
  });

  it.each(LANGUAGES)("%s: the month alone", language => {
    expect(formatDate("2026-12-03", "MMMM", { locale: language })).toBe(EXPECTED_MONTH[language]);
    expect(formatDate("2026-12-03", "MMMM YYYY", { locale: language })).toBe(`${ EXPECTED_MONTH[language] } 2026`);
  });

  it.each(LANGUAGES)("%s: the names are the names of Intl for all months", language => {
    for (let month = 0; month < 12; month++) {
      const INTL = new Intl.DateTimeFormat(language, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, month, 15)));
      expect(formatDate(new Date(2026, month, 15), "MMMM", { locale: language })).toBe(INTL);
      const INTL_SHORT = new Intl.DateTimeFormat(language, { month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, month, 15)));
      expect(formatDate(new Date(2026, month, 15), "MMM", { locale: language })).toBe(INTL_SHORT);
    }
  });

  it.each(LANGUAGES)("%s: the names are the names of Intl for all days of the week", language => {
    for (let day = 0; day < 7; day++) {
      const DATE_DAY = new Date(2026, 10, 29 + day);
      const INTL = new Intl.DateTimeFormat(language, { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 10, 29 + day)));
      const INTL_SHORT = new Intl.DateTimeFormat(language, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 10, 29 + day)));
      expect(formatDate(DATE_DAY, "dddd", { locale: language })).toBe(INTL);
      expect(formatDate(DATE_DAY, "ddd", { locale: language })).toBe(INTL_SHORT);
      expect(formatDate(DATE_DAY, "dd", { locale: language })).toBe(INTL_SHORT.slice(0, 2));
    }
  });

  it.each(LANGUAGES)("%s: all names are not empty and the 12 months are different", language => {
    const MONTHS = new Set();
    for (let month = 0; month < 12; month++) {
      const NAME = formatDate(new Date(2026, month, 1), "MMMM", { locale: language });
      expect(NAME.length).toBeGreaterThan(2);
      MONTHS.add(NAME);
    }
    // Arabic has 2 names for some months in Intl, but never fewer than 10 different
    expect(MONTHS.size).toBeGreaterThanOrEqual(10);
    const DAYS = new Set();
    for (let day = 0; day < 7; day++) {
      DAYS.add(formatDate(new Date(2026, 10, 29 + day), "dddd", { locale: language }));
    }
    expect(DAYS.size).toBe(7);
  });

  it.each(["ru", "uk", "pl", "hr"])("%s: the month after a day is in the genitive, alone it is not", language => {
    const WITH_DAY = formatDate("2026-12-03", "D MMMM", { locale: language });
    const ALONE = formatDate("2026-12-03", "MMMM", { locale: language });
    expect(WITH_DAY).not.toBe(`3 ${ ALONE }`);
    expect(formatDate("2026-12-03", "DD. MMMM YYYY", { locale: language })).toContain(WITH_DAY.split(" ")[1]);
    expect(formatDate("2026-12-03", "[am] D [of] MMMM", { locale: language })).toContain(WITH_DAY.split(" ")[1]);
  });

  it.each(["de", "en", "fr", "es", "it", "nl", "ar"])("%s: the month has the same name with and without a day", language => {
    expect(formatDate("2026-12-03", "D MMMM", { locale: language })).toBe(`3 ${ formatDate("2026-12-03", "MMMM", { locale: language }) }`);
  });

  it("short names with a day", () => {
    expect(formatDate("2026-12-03", "D MMM", { locale: "ru" })).toBe("3 дек.");
    expect(formatDate("2026-12-03", "D MMM", { locale: "fr" })).toBe("3 déc.");
    expect(formatDate("2026-12-03", "D MMM", { locale: "en" })).toBe("3 Dec");
  });

  it("a text with MMMM in brackets is not a token", () => {
    expect(formatDate("2026-12-03", "[MMMM] MMMM", { locale: "de" })).toBe("MMMM Dezember");
  });

  it("the numbers stay Latin digits in all languages", () => {
    for (const language of LANGUAGES) {
      expect(formatDate("2026-12-03T10:05", "DD.MM.YYYY HH:mm", { locale: language })).toBe("03.12.2026 10:05");
    }
  });

  it("the default language is the language of the library", () => {
    expect(formatDate("2026-12-03", "dddd MMMM")).toBe("Thursday December");
  });

  it("an unknown language falls back to English", () => {
    expect(formatDate("2026-12-03", "dddd MMMM", { locale: "xx-invalid-locale-zz" })).toBe("Thursday December");
  });

  it("an empty language falls back to the language of the library", () => {
    expect(formatDate("2026-12-03", "dddd MMMM", { locale: "" })).toBe("Thursday December");
  });

  it("a region of a language", () => {
    expect(formatDate("2026-12-03", "MMMM", { locale: "de-CH" })).toBe("Dezember");
    expect(formatDate("2026-12-03", "MMMM", { locale: "es-MX" })).toBe("diciembre");
    expect(formatDate("2026-12-03", "MMMM", { locale: "pt-BR" })).toBe("dezembro");
  });

  it("other languages also work", () => {
    expect(formatDate("2026-12-03", "MMMM", { locale: "ja" })).toBe("12月");
    expect(formatDate("2026-12-03", "dddd", { locale: "tr" })).toBe("Perşembe");
  });
});
