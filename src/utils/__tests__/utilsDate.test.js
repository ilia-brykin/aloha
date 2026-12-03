import {
  describe,
  expect,
  it,
} from "vitest";

import moment from "moment";
import {
  addToDate,
  diffDates,
  endOfDate,
  formatDate,
  getDaysInMonth,
  getIsoWeek,
  parseDateByFormat,
  startOfDate,
  toDate,
} from "../utilsDate";

moment.suppressDeprecationWarnings = true;

const VALUES = [
  "2025-03-05",
  "2025-03-05T13:30",
  "2025-03-05T13:30:15",
  "2025-03-05 13:30:15.123",
  "2025-03-05T13:30:00Z",
  "2025-03-05T13:30:00+02:00",
  "2024-02-29",
  "2025-02-30",
  "2025-12-31T23:59:59",
  "2021-01-03",
  "2020-12-31",
  "20250305",
  "2025-03",
  "2025",
  "garbage",
  "Mar 5, 2025 10:00",
];

const VALID = VALUES.filter(value => moment(value).isValid());
const INVALID = VALUES.filter(value => !moment(value).isValid());

describe("utilsDate: moment compatibility", () => {
  it.each(VALID)("toDate / format of %s", value => {
    const M = moment(value);
    const D = toDate(value);
    expect(D.getTime()).toBe(M.valueOf());
    expect(formatDate(D)).toBe(M.format());
    expect(formatDate(D, "dddd, DD. MMMM YYYY, HH:mm:ss.SSS A W GGGG Q DDDD ZZ")).toBe(M.format("dddd, DD. MMMM YYYY, HH:mm:ss.SSS A W GGGG Q DDDD ZZ"));
    expect(formatDate(D, "YYYY-MM-DD[T]HH:mm:ss")).toBe(M.format("YYYY-MM-DD[T]HH:mm:ss"));
    expect(getIsoWeek(D)).toBe(M.isoWeek());
  });

  it.each(INVALID)("%s is invalid like in moment", value => {
    expect(toDate(value)).toBe(null);
  });

  it("returns null for empty values", () => {
    expect(toDate(null)).toBe(null);
    expect(toDate("")).toBe(null);
    expect(toDate(undefined)).toBe(null);
    expect(formatDate("")).toBe("");
  });

  it.each([
    ["05.03.2025 13:30", "DD.MM.YYYY HH:mm"],
    ["5.3.25", "D.M.YY"],
    ["2025-03-05", "YYYY-MM-DD"],
    ["13:30", "HH:mm"],
    ["31.02.2025", "DD.MM.YYYY"],
    ["32.01.2025", "DD.MM.YYYY"],
    ["abc", "DD.MM.YYYY"],
    ["05/03/2025 01:30 PM", "DD/MM/YYYY hh:mm A"],
    ["2025-03", "YYYY-MM"],
    ["05.03.", "DD.MM.YYYY"],
    ["1.1.2025 7:5", "D.M.YYYY H:m"],
  ])("parse %s by %s", (text, format) => {
    const M = moment(text, format);
    const D = parseDateByFormat(text, format);
    expect(D ? D.getTime() : null).toBe(M.isValid() ? M.valueOf() : null);
  });

  it("month names", () => {
    const D = parseDateByFormat("5 March 2025", "D MMMM YYYY");
    expect(formatDate(D, "YYYY-MM-DD")).toBe("2025-03-05");
    const DE = parseDateByFormat("5 März 2025", "D MMMM YYYY", { locale: "de" });
    expect(formatDate(DE, "YYYY-MM-DD")).toBe("2025-03-05");
    expect(formatDate(D, "MMMM", { locale: "de" })).toBe("März");
  });

  it.each([
    ["2025-01-31T10:00", 1, "months"],
    ["2024-02-29", 1, "years"],
    ["2025-03-30T12:00", 1, "days"],
    ["2025-03-05T10:00", -2, "weeks"],
    ["2025-03-05T10:00", 90, "minutes"],
    ["2025-03-05T10:00", 2.5, "hours"],
    ["2025-03-31", -1, "months"],
    ["2025-03-05", 14, "months"],
    ["2025-03-05", -14, "months"],
  ])("add %s %s %s", (value, amount, unit) => {
    expect(addToDate(value, amount, unit).getTime()).toBe(moment(value).add(amount, unit).valueOf());
  });

  it("diff, startOf, endOf", () => {
    const A = "2025-03-09T23:00";
    const B = "2025-03-05T10:30:20";
    for (const unit of ["seconds", "minutes", "hours", "days", "weeks"]) {
      expect(diffDates(A, B, unit)).toBe(moment(A).diff(moment(B), unit));
      expect(diffDates(B, A, unit)).toBe(moment(B).diff(moment(A), unit));
    }
    expect(diffDates(A, B)).toBe(moment(A).diff(moment(B)));
    for (const unit of ["year", "month", "day", "hour", "minute"]) {
      expect(startOfDate(B, unit).getTime()).toBe(moment(B).startOf(unit).valueOf());
      expect(endOfDate(B, unit).getTime()).toBe(moment(B).endOf(unit).valueOf());
    }
  });

  it("days in month", () => {
    expect(getDaysInMonth(2024, 1)).toBe(29);
    expect(getDaysInMonth(2025, 1)).toBe(28);
  });
});
