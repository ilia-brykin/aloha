import {
  describe,
  expect,
  it,
} from "vitest";

import {
  addToDate,
  diffDates,
  endOfDate,
  formatDate,
  getDaysInMonth,
  isLeapYear,
  setTimeOfDate,
  startOfDate,
} from "../utilsDate";
import {
  useTimeZone,
} from "./utilsDate.helpers";

const f = (date, format = "YYYY-MM-DD HH:mm:ss.SSS") => formatDate(date, format);

describe("getDaysInMonth and isLeapYear", () => {
  it.each([
    [2026, 0, 31],
    [2026, 1, 28],
    [2026, 2, 31],
    [2026, 3, 30],
    [2026, 4, 31],
    [2026, 5, 30],
    [2026, 6, 31],
    [2026, 7, 31],
    [2026, 8, 30],
    [2026, 9, 31],
    [2026, 10, 30],
    [2026, 11, 31],
    [2024, 1, 29],
    [2000, 1, 29],
    [1900, 1, 28],
    [2100, 1, 28],
    [2400, 1, 29],
  ])("%s month %s has %s days", (year, month, days) => {
    expect(getDaysInMonth(year, month)).toBe(days);
  });

  it.each([
    [2024, true], [2025, false], [2026, false], [2028, true], [1900, false], [2000, true], [2100, false], [2400, true],
  ])("%s is a leap year: %s", (year, expected) => {
    expect(isLeapYear(year)).toBe(expected);
  });

  it("a month over 11 or under 0 goes to the next or the previous year", () => {
    expect(getDaysInMonth(2026, 12)).toBe(31);
    expect(getDaysInMonth(2026, -1)).toBe(31);
  });
});

describe("addToDate", () => {
  useTimeZone("Europe/Berlin");

  it.each([
    ["2026-12-03T10:05:09.500", 1, "ms", "2026-12-03 10:05:09.501"],
    ["2026-12-03T10:05:09.500", 500, "milliseconds", "2026-12-03 10:05:10.000"],
    ["2026-12-03T10:05:09", 1, "second", "2026-12-03 10:05:10.000"],
    ["2026-12-03T10:05:09", 60, "seconds", "2026-12-03 10:06:09.000"],
    ["2026-12-03T10:05:09", -10, "seconds", "2026-12-03 10:04:59.000"],
    ["2026-12-03T10:05", 1, "minute", "2026-12-03 10:06:00.000"],
    ["2026-12-03T10:05", 55, "minutes", "2026-12-03 11:00:00.000"],
    ["2026-12-03T10:05", -5, "minutes", "2026-12-03 10:00:00.000"],
    ["2026-12-03T10:05", 1440, "minutes", "2026-12-04 10:05:00.000"],
    ["2026-12-03T10:05", 1, "hour", "2026-12-03 11:05:00.000"],
    ["2026-12-03T10:05", 14, "hours", "2026-12-04 00:05:00.000"],
    ["2026-12-03T10:05", -11, "hours", "2026-12-02 23:05:00.000"],
    ["2026-12-03T10:05", 1, "day", "2026-12-04 10:05:00.000"],
    ["2026-12-03T10:05", 28, "days", "2026-12-31 10:05:00.000"],
    ["2026-12-03T10:05", 29, "days", "2027-01-01 10:05:00.000"],
    ["2026-12-03T10:05", -3, "days", "2026-11-30 10:05:00.000"],
    ["2026-12-03T10:05", -336, "days", "2026-01-01 10:05:00.000"],
    ["2026-12-03T10:05", 365, "days", "2027-12-03 10:05:00.000"],
    ["2026-12-03T10:05", 1, "week", "2026-12-10 10:05:00.000"],
    ["2026-12-03T10:05", -1, "weeks", "2026-11-26 10:05:00.000"],
    ["2026-12-03T10:05", 52, "weeks", "2027-12-02 10:05:00.000"],
    ["2026-12-03T10:05", 1, "month", "2027-01-03 10:05:00.000"],
    ["2026-12-03T10:05", 2, "months", "2027-02-03 10:05:00.000"],
    ["2026-12-03T10:05", -12, "months", "2025-12-03 10:05:00.000"],
    ["2026-12-03T10:05", -13, "months", "2025-11-03 10:05:00.000"],
    ["2026-12-03T10:05", 1, "year", "2027-12-03 10:05:00.000"],
    ["2026-12-03T10:05", -26, "years", "2000-12-03 10:05:00.000"],
    ["2026-12-03T10:05", 0, "days", "2026-12-03 10:05:00.000"],
  ])("%s + %s %s", (value, amount, unit, expected) => {
    expect(f(addToDate(value, amount, unit))).toBe(expected);
  });

  it.each([
    ["2026-01-31", 1, "month", "2026-02-28"],
    ["2024-01-31", 1, "month", "2024-02-29"],
    ["2026-01-31", 2, "months", "2026-03-31"],
    ["2026-01-31", 3, "months", "2026-04-30"],
    ["2026-03-31", -1, "month", "2026-02-28"],
    ["2026-05-31", -1, "month", "2026-04-30"],
    ["2026-08-31", 1, "month", "2026-09-30"],
    ["2026-10-31", 2, "months", "2026-12-31"],
    ["2026-10-31", 4, "months", "2027-02-28"],
    ["2024-02-29", 1, "year", "2025-02-28"],
    ["2024-02-29", 4, "years", "2028-02-29"],
    ["2024-02-29", -1, "year", "2023-02-28"],
    ["2024-02-29", 12, "months", "2025-02-28"],
    ["2026-01-30", 1, "month", "2026-02-28"],
    ["2026-01-29", 1, "month", "2026-02-28"],
    ["2026-01-28", 1, "month", "2026-02-28"],
    ["2026-12-31", 2, "months", "2027-02-28"],
    ["2026-01-31", 12, "months", "2027-01-31"],
    ["2026-01-31", 11, "months", "2026-12-31"],
    ["2026-01-31", -2, "months", "2025-11-30"],
  ])("a month ends on the last day: %s + %s %s = %s", (value, amount, unit, expected) => {
    expect(f(addToDate(value, amount, unit), "YYYY-MM-DD")).toBe(expected);
  });

  it("every month of a year plus one month ends in the next month", () => {
    for (let month = 0; month < 12; month++) {
      const RESULT = addToDate(new Date(2026, month, getDaysInMonth(2026, month) < 31 ? getDaysInMonth(2026, month) : 31), 1, "month");
      expect(RESULT.getMonth()).toBe((month + 1) % 12);
    }
  });

  it("the time is kept by months and years", () => {
    expect(f(addToDate("2026-01-31T23:59:59.999", 1, "month"))).toBe("2026-02-28 23:59:59.999");
    expect(f(addToDate("2024-02-29T01:02:03.004", 1, "year"))).toBe("2025-02-28 01:02:03.004");
  });

  it("the value is not changed", () => {
    const ORIGINAL = new Date(2026, 11, 3, 10, 5);
    addToDate(ORIGINAL, 5, "days");
    addToDate(ORIGINAL, 5, "months");
    expect(ORIGINAL.getTime()).toBe(new Date(2026, 11, 3, 10, 5).getTime());
  });

  it("a fraction of a day or a month is rounded (like moment)", () => {
    expect(f(addToDate("2026-12-03T10:00", 1.4, "days"), "YYYY-MM-DD")).toBe("2026-12-04");
    expect(f(addToDate("2026-12-03T10:00", 1.5, "days"), "YYYY-MM-DD")).toBe("2026-12-05");
    expect(f(addToDate("2026-12-03T10:00", 0.5, "months"), "YYYY-MM-DD")).toBe("2027-01-03");
    expect(f(addToDate("2026-12-03T10:00", -1.5, "days"), "YYYY-MM-DD")).toBe("2026-12-01");
  });

  it("a fraction of an hour is exact", () => {
    expect(f(addToDate("2026-12-03T10:00", 0.5, "hours"), "HH:mm")).toBe("10:30");
    expect(f(addToDate("2026-12-03T10:00", 2.25, "hours"), "HH:mm")).toBe("12:15");
  });

  it("an invalid value gives an Invalid Date", () => {
    expect(addToDate("garbage", 1, "day").getTime()).toBeNaN();
    expect(addToDate(null, 1, "day").getTime()).toBeNaN();
  });

  it("an unknown unit throws", () => {
    expect(() => addToDate("2026-12-03", 1, "decade")).toThrow();
    expect(() => addToDate("2026-12-03", 1, undefined)).toThrow();
  });

  it("a big step", () => {
    expect(f(addToDate("2026-12-03", 10000, "days"), "YYYY-MM-DD")).toBe("2054-04-20");
    expect(f(addToDate("2026-12-03", 1200, "months"), "YYYY-MM-DD")).toBe("2126-12-03");
  });

  it("a series: 100 steps of one day have the same hour all the time", () => {
    let date = toLocal("2026-01-01T09:00");
    for (let step = 0; step < 400; step++) {
      expect(date.getHours()).toBe(9);
      date = addToDate(date, 1, "day");
    }
  });
});

function toLocal(text) {
  return new Date(text);
}

describe("diffDates", () => {
  useTimeZone("Europe/Berlin");

  it.each([
    ["2026-12-03T10:00:01", "2026-12-03T10:00:00", "seconds", 1],
    ["2026-12-03T10:00:00", "2026-12-03T10:00:01", "seconds", -1],
    ["2026-12-03T10:01:00", "2026-12-03T10:00:00", "minutes", 1],
    ["2026-12-03T10:00:59", "2026-12-03T10:00:00", "minutes", 0],
    ["2026-12-03T11:00:00", "2026-12-03T10:00:00", "hours", 1],
    ["2026-12-03T10:59:59", "2026-12-03T10:00:00", "hours", 0],
    ["2026-12-04T10:00:00", "2026-12-03T10:00:00", "days", 1],
    ["2026-12-04T09:59:59", "2026-12-03T10:00:00", "days", 0],
    ["2026-12-03T10:00:00", "2026-12-04T10:00:01", "days", -1],
    ["2026-12-03T10:00:00", "2026-12-04T09:59:59", "days", 0],
    ["2026-12-10T10:00:00", "2026-12-03T10:00:00", "weeks", 1],
    ["2026-12-09T10:00:00", "2026-12-03T10:00:00", "weeks", 0],
    ["2026-12-31", "2026-01-01", "days", 364],
    ["2027-01-01", "2026-01-01", "days", 365],
    ["2025-01-01", "2024-01-01", "days", 366],
    ["2026-03-01", "2026-02-01", "days", 28],
    ["2026-12-03", "2026-12-03", "days", 0],
    ["2026-12-03T10:00:00.999", "2026-12-03T10:00:00", "seconds", 0],
    ["2026-12-03T10:00:00", "2026-12-03T10:00:00.001", "seconds", 0],
    ["2026-12-03T10:00:00", "2026-12-03T10:00:01", "ms", -1000],
    ["2026-12-03T10:00:00.250", "2026-12-03T10:00:00", "ms", 250],
  ])("%s - %s in %s = %s", (a, b, unit, expected) => {
    expect(diffDates(a, b, unit)).toBe(expected);
  });

  it("without a unit it is the difference in milliseconds", () => {
    expect(diffDates("2026-12-03T10:00:01", "2026-12-03T10:00:00")).toBe(1000);
    expect(diffDates(new Date(5), new Date(2))).toBe(3);
  });

  it("the result is never -0", () => {
    expect(Object.is(diffDates("2026-12-03T10:00:00", "2026-12-03T10:00:30", "minutes"), 0)).toBe(true);
    expect(Object.is(diffDates("2026-12-03T10:00:00", "2026-12-04T09:00:00", "days"), 0)).toBe(true);
  });

  it("Date, timestamp and text can be mixed", () => {
    expect(diffDates(new Date(2026, 11, 4), "2026-12-03", "days")).toBe(1);
    expect(diffDates(new Date(2026, 11, 4).getTime(), new Date(2026, 11, 3), "days")).toBe(1);
  });

  it("an invalid value gives NaN", () => {
    expect(diffDates("garbage", "2026-12-03", "days")).toBeNaN();
    expect(diffDates("2026-12-03", null, "days")).toBeNaN();
  });

  it("months and years are not supported", () => {
    expect(() => diffDates("2026-12-03", "2026-11-03", "months")).toThrow();
    expect(() => diffDates("2026-12-03", "2025-12-03", "years")).toThrow();
  });

  it("an unknown unit throws", () => {
    expect(() => diffDates("2026-12-03", "2026-11-03", "foo")).toThrow();
  });

  it("the a - b and b - a differ only in the sign", () => {
    const A = "2026-03-15T13:45:12";
    const B = "2026-02-01T08:10:55";
    for (const unit of ["seconds", "minutes", "hours", "days", "weeks"]) {
      expect(diffDates(A, B, unit)).toBe(-diffDates(B, A, unit) + 0);
    }
  });
});

describe("startOfDate and endOfDate", () => {
  useTimeZone("Europe/Berlin");

  it.each([
    ["year", "2026-01-01 00:00:00.000", "2026-12-31 23:59:59.999"],
    ["month", "2026-12-01 00:00:00.000", "2026-12-31 23:59:59.999"],
    ["day", "2026-12-03 00:00:00.000", "2026-12-03 23:59:59.999"],
    ["hour", "2026-12-03 10:00:00.000", "2026-12-03 10:59:59.999"],
    ["minute", "2026-12-03 10:05:00.000", "2026-12-03 10:05:59.999"],
    ["second", "2026-12-03 10:05:09.000", "2026-12-03 10:05:09.999"],
  ])("%s", (unit, start, end) => {
    expect(f(startOfDate("2026-12-03T10:05:09.123", unit))).toBe(start);
    expect(f(endOfDate("2026-12-03T10:05:09.123", unit))).toBe(end);
  });

  it.each([
    ["2026-02-10", "2026-02-28"],
    ["2024-02-10", "2024-02-29"],
    ["2026-04-10", "2026-04-30"],
    ["2026-01-10", "2026-01-31"],
  ])("the end of the month of %s is %s", (value, expected) => {
    expect(f(endOfDate(value, "month"), "YYYY-MM-DD")).toBe(expected);
  });

  it("a plural unit also works", () => {
    expect(f(startOfDate("2026-12-03T10:05", "days"))).toBe("2026-12-03 00:00:00.000");
    expect(f(endOfDate("2026-12-03T10:05", "months"), "YYYY-MM-DD")).toBe("2026-12-31");
  });

  it("start and end are in the same day, the next start is 1 ms after the end", () => {
    const END = endOfDate("2026-12-03T10:05", "day");
    expect(startOfDate(addToDate(END, 1, "ms"), "day").getTime()).toBe(addToDate(END, 1, "ms").getTime());
    expect(f(addToDate(END, 1, "ms"), "YYYY-MM-DD")).toBe("2026-12-04");
  });

  it("the value is not changed", () => {
    const ORIGINAL = new Date(2026, 11, 3, 10, 5);
    startOfDate(ORIGINAL, "day");
    endOfDate(ORIGINAL, "month");
    expect(ORIGINAL.getTime()).toBe(new Date(2026, 11, 3, 10, 5).getTime());
  });

  it("an invalid value gives an Invalid Date", () => {
    expect(startOfDate("garbage", "day").getTime()).toBeNaN();
    expect(endOfDate(null, "day").getTime()).toBeNaN();
  });

  it("a week is not supported", () => {
    expect(() => startOfDate("2026-12-03", "week")).toThrow();
    expect(() => startOfDate("2026-12-03", "decade")).toThrow();
  });

  it("the start of the year of a year before 100", () => {
    const DATE = new Date(2000, 5, 15);
    DATE.setFullYear(50);
    expect(startOfDate(DATE, "year").getFullYear()).toBe(50);
    expect(startOfDate(DATE, "month").getFullYear()).toBe(50);
  });
});

describe("setTimeOfDate", () => {
  useTimeZone("Europe/Berlin");

  it("sets all parts", () => {
    expect(f(setTimeOfDate("2026-12-03T10:05:09.123", { hours: 1, minutes: 2, seconds: 3, ms: 4 }))).toBe("2026-12-03 01:02:03.004");
  });

  it("a part that is not given stays", () => {
    expect(f(setTimeOfDate("2026-12-03T10:05:09.123", { hours: 9 }))).toBe("2026-12-03 09:05:09.123");
    expect(f(setTimeOfDate("2026-12-03T10:05:09.123", { minutes: 0 }))).toBe("2026-12-03 10:00:09.123");
    expect(f(setTimeOfDate("2026-12-03T10:05:09.123", { seconds: 0, ms: 0 }))).toBe("2026-12-03 10:05:00.000");
  });

  it("without parts nothing changes", () => {
    expect(f(setTimeOfDate("2026-12-03T10:05:09.123"))).toBe("2026-12-03 10:05:09.123");
    expect(f(setTimeOfDate("2026-12-03T10:05:09.123", {}))).toBe("2026-12-03 10:05:09.123");
  });

  it("the day is not changed", () => {
    expect(f(setTimeOfDate("2026-12-03", { hours: 23, minutes: 59 }), "YYYY-MM-DD HH:mm")).toBe("2026-12-03 23:59");
  });

  it("the value is not changed", () => {
    const ORIGINAL = new Date(2026, 11, 3, 10, 5);
    setTimeOfDate(ORIGINAL, { hours: 1 });
    expect(ORIGINAL.getTime()).toBe(new Date(2026, 11, 3, 10, 5).getTime());
  });

  it("an invalid value gives an Invalid Date", () => {
    expect(setTimeOfDate("garbage", { hours: 1 }).getTime()).toBeNaN();
  });

  it("the hour 0 is set (not ignored like a false value)", () => {
    expect(f(setTimeOfDate("2026-12-03T10:05", { hours: 0, minutes: 0 }), "HH:mm")).toBe("00:00");
  });
});
