import {
  describe,
  expect,
  it,
} from "vitest";

import {
  formatDate,
  formatTime,
  isDateObject,
  isPlainObject,
  isValidDate,
  isValidRangeDate,
  parseDate,
  parseTime,
} from "../utils";
import {
  useLanguage,
} from "../../../utils/__tests__/utilsDate.helpers";

useLanguage("en");

describe("ADatepicker utils: formatDate", () => {
  it.each([
    [new Date(2026, 11, 3, 10, 5), "DD.MM.YYYY", "03.12.2026"],
    [new Date(2026, 11, 3, 10, 5), "YYYY-MM-DD HH:mm", "2026-12-03 10:05"],
    [new Date(2026, 0, 1), "D.M.YY", "1.1.26"],
    [new Date(2026, 11, 3, 15, 5), "hh:mm A", "03:05 PM"],
    ["2026-12-03", "DD.MM.YYYY", "03.12.2026"],
    ["2026-12-03T10:05:00", "HH:mm", "10:05"],
    [new Date(2026, 11, 3).getTime(), "DD.MM.YYYY", "03.12.2026"],
  ])("%s by %s", (date, format, expected) => {
    expect(formatDate(date, format)).toBe(expected);
  });

  it.each([null, undefined, "", 0, false])("empty value %s", value => {
    expect(formatDate(value, "DD.MM.YYYY")).toBe("");
  });

  it("an invalid date is an empty text", () => {
    expect(formatDate("garbage", "DD.MM.YYYY")).toBe("");
    expect(formatDate(new Date(NaN), "DD.MM.YYYY")).toBe("");
  });

  it("the names in the language", () => {
    expect(formatDate(new Date(2026, 11, 3), "D MMMM YYYY", "de")).toBe("3 Dezember 2026");
    expect(formatDate(new Date(2026, 11, 3), "D MMMM YYYY", "ru")).toBe("3 декабря 2026");
    expect(formatDate(new Date(2026, 11, 3), "D MMMM YYYY", "fr")).toBe("3 décembre 2026");
    expect(formatDate(new Date(2026, 11, 3), "dddd", "es")).toBe("jueves");
    expect(formatDate(new Date(2026, 11, 3), "MMMM")).toBe("December");
  });
});

describe("ADatepicker utils: parseDate", () => {
  it.each([
    ["03.12.2026", "YYYY-MM-DD", "DD.MM.YYYY", "2026-12-03"],
    ["2026-12-03", "DD.MM.YYYY", "YYYY-MM-DD", "03.12.2026"],
    ["03.12.2026 10:05", "YYYY-MM-DD HH:mm", "DD.MM.YYYY HH:mm", "2026-12-03 10:05"],
    ["3.1.2026", "DD.MM.YYYY", "D.M.YYYY", "03.01.2026"],
    ["12/03/2026", "YYYY-MM-DD", "MM/DD/YYYY", "2026-12-03"],
    ["03.12.2026", "DD.MM.YYYY", "DD.MM.YYYY", "03.12.2026"],
  ])("%s: write as %s, read as %s", (value, format, formatSave, expected) => {
    expect(parseDate(value, format, formatSave)).toBe(expected);
  });

  it.each([
    ["31.02.2026", "DD.MM.YYYY"],
    ["32.12.2026", "DD.MM.YYYY"],
    ["abc", "DD.MM.YYYY"],
    ["", "DD.MM.YYYY"],
    [null, "DD.MM.YYYY"],
    [undefined, "DD.MM.YYYY"],
  ])("an invalid text %s is null", (value, formatSave) => {
    expect(parseDate(value, "YYYY-MM-DD", formatSave)).toBe(null);
  });

  it("the names of the months in the language of the display format", () => {
    expect(parseDate("03.12.2026", "D MMMM YYYY", "DD.MM.YYYY", "de")).toBe("3 Dezember 2026");
    expect(parseDate("03.12.2026", "D MMMM YYYY", "DD.MM.YYYY", "ru")).toBe("3 декабря 2026");
  });

  it("the date read from the language names is the same date", () => {
    const RESULTS = ["ar", "de", "en", "es", "fr", "hr", "it", "nl", "pl", "ru", "uk"].map(language => {
      const TEXT = formatDate(new Date(2026, 11, 3), "D MMMM YYYY", language);
      return [language, parseDate(TEXT, "DD.MM.YYYY", "D MMMM YYYY", language)];
    });
    expect(RESULTS.filter(([, result]) => result !== "03.12.2026")).toEqual([]);
  });
});

describe("ADatepicker utils: the other helpers", () => {
  it("isValidDate", () => {
    expect(isValidDate(new Date())).toBe(true);
    expect(isValidDate("2026-12-03")).toBe(true);
    expect(isValidDate(0)).toBe(true);
    expect(isValidDate(null)).toBe(false);
    expect(isValidDate(undefined)).toBe(false);
    expect(isValidDate("garbage")).toBe(false);
    expect(isValidDate(new Date(NaN))).toBe(false);
  });

  it("isValidRangeDate", () => {
    expect(isValidRangeDate([new Date(2026, 0, 1), new Date(2026, 0, 2)])).toBe(true);
    expect(isValidRangeDate([new Date(2026, 0, 1), new Date(2026, 0, 1)])).toBe(true);
    expect(isValidRangeDate([new Date(2026, 0, 2), new Date(2026, 0, 1)])).toBe(false);
    expect(isValidRangeDate([new Date(2026, 0, 1)])).toBe(false);
    expect(isValidRangeDate("2026")).toBe(false);
    expect(isValidRangeDate([null, new Date()])).toBe(false);
  });

  it("isDateObject and isPlainObject", () => {
    expect(isDateObject(new Date())).toBe(true);
    expect(isDateObject("2026-01-01")).toBe(false);
    expect(isPlainObject({})).toBe(true);
    expect(isPlainObject([])).toBe(false);
    expect(isPlainObject(new Date())).toBe(false);
  });

  it("parseTime", () => {
    expect(parseTime("10:05")).toEqual({ hours: 10, minutes: 5 });
    expect(parseTime("00:00")).toEqual({ hours: 0, minutes: 0 });
    expect(parseTime("23:59:59")).toEqual({ hours: 23, minutes: 59 });
    expect(parseTime("10")).toBe(null);
    expect(parseTime("")).toBe(null);
    expect(parseTime(null)).toBe(null);
  });

  it("formatTime", () => {
    expect(formatTime({ hours: 9, minutes: 5 })).toBe("09:05");
    expect(formatTime({ hours: 0, minutes: 0 })).toBe("00:00");
    expect(formatTime({ hours: 15, minutes: 30 }, "12")).toBe("03:30 pm");
    expect(formatTime({ hours: 15, minutes: 30 }, "12", "A")).toBe("03:30 PM");
    expect(formatTime({ hours: 0, minutes: 5 }, "12")).toBe("12:05 am");
    expect(formatTime({ hours: 12, minutes: 0 }, "12")).toBe("12:00 pm");
  });
});
