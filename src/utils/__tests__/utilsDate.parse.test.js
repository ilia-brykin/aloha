import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  LANGUAGES,
  useTimeZone,
} from "./utilsDate.helpers";
import {
  formatDate,
  parseDateByFormat,
  toDate,
} from "../utilsDate";

const parts = date => date && formatDate(date, "YYYY-MM-DD HH:mm:ss.SSS");

describe("toDate", () => {
  useTimeZone("Europe/Berlin");

  it.each([null, undefined, "", {}, [], true, false, Symbol.iterator.toString() && undefined])("empty or wrong type %s", value => {
    expect(toDate(value)).toBe(null);
  });

  it.each([NaN, Infinity, -Infinity, new Date(NaN), "abc", "12a3", "2025-13-01", "2025-00-10", "2025-02-30", "2025-04-31", "2023-02-29", "2026-01-01T25:00", "2026-01-01T10:60", "2026-01-01T10:00:60"])("invalid value %s", value => {
    expect(toDate(value)).toBe(null);
  });

  it("a Date is copied", () => {
    const ORIGINAL = new Date(2026, 0, 1);
    const COPY = toDate(ORIGINAL);
    expect(COPY).not.toBe(ORIGINAL);
    expect(COPY.getTime()).toBe(ORIGINAL.getTime());
    COPY.setFullYear(2000);
    expect(ORIGINAL.getFullYear()).toBe(2026);
  });

  it("a timestamp", () => {
    expect(toDate(0).getTime()).toBe(0);
    expect(toDate(1764756309000).getTime()).toBe(1764756309000);
    expect(toDate(-1).getTime()).toBe(-1);
  });

  it.each([
    ["2026-12-03", "2026-12-03 00:00:00.000"],
    ["2026-12", "2026-12-01 00:00:00.000"],
    ["2026", "2026-01-01 00:00:00.000"],
    ["20261203", "2026-12-03 00:00:00.000"],
    ["2026-12-03T10", "2026-12-03 10:00:00.000"],
    ["2026-12-03T10:05", "2026-12-03 10:05:00.000"],
    ["2026-12-03T10:05:09", "2026-12-03 10:05:09.000"],
    ["2026-12-03T10:05:09.1", "2026-12-03 10:05:09.100"],
    ["2026-12-03T10:05:09.12", "2026-12-03 10:05:09.120"],
    ["2026-12-03T10:05:09.123", "2026-12-03 10:05:09.123"],
    ["2026-12-03T10:05:09.123456", "2026-12-03 10:05:09.123"],
    ["2026-12-03T10:05:09,5", "2026-12-03 10:05:09.500"],
    ["2026-12-03 10:05", "2026-12-03 10:05:00.000"],
    ["2026-12-03 10:05:09", "2026-12-03 10:05:09.000"],
    ["  2026-12-03T10:05  ", "2026-12-03 10:05:00.000"],
    ["20261203T100509", "2026-12-03 10:05:09.000"],
    ["2024-02-29", "2024-02-29 00:00:00.000"],
    ["2000-02-29", "2000-02-29 00:00:00.000"],
    ["2026-12-03T00:00", "2026-12-03 00:00:00.000"],
    ["2026-12-03T23:59:59.999", "2026-12-03 23:59:59.999"],
    ["2026-12-31T23:59:59", "2026-12-31 23:59:59.000"],
    ["2026-01-01T00:00:00", "2026-01-01 00:00:00.000"],
  ])("ISO string %s is the local time", (text, expected) => {
    expect(parts(toDate(text))).toBe(expected);
  });

  it("24:00 is the end of the day", () => {
    expect(parts(toDate("2026-12-03T24:00"))).toBe("2026-12-04 00:00:00.000");
  });

  it.each([
    ["2026-12-03T10:05:00Z", Date.UTC(2026, 11, 3, 10, 5)],
    ["2026-12-03T10:05:00z", Date.UTC(2026, 11, 3, 10, 5)],
    ["2026-12-03T10:05:00+00:00", Date.UTC(2026, 11, 3, 10, 5)],
    ["2026-12-03T10:05:00+01:00", Date.UTC(2026, 11, 3, 9, 5)],
    ["2026-12-03T10:05:00-05:00", Date.UTC(2026, 11, 3, 15, 5)],
    ["2026-12-03T10:05:00+0530", Date.UTC(2026, 11, 3, 4, 35)],
    ["2026-12-03T10:05:00+05", Date.UTC(2026, 11, 3, 5, 5)],
    ["2026-12-03T10:05:00.250Z", Date.UTC(2026, 11, 3, 10, 5, 0, 250)],
    ["2026-12-03T23:30:00-02:00", Date.UTC(2026, 11, 4, 1, 30)],
    ["2026-12-03T00:30:00+02:00", Date.UTC(2026, 11, 2, 22, 30)],
    ["2026-12-03T10:05Z", Date.UTC(2026, 11, 3, 10, 5)],
  ])("ISO string with an offset %s", (text, expected) => {
    expect(toDate(text).getTime()).toBe(expected);
  });

  it("the same moment with different offsets", () => {
    expect(toDate("2026-12-03T12:00:00+02:00").getTime()).toBe(toDate("2026-12-03T10:00:00Z").getTime());
    expect(toDate("2026-12-03T12:00:00+02:00").getTime()).toBe(toDate("2026-12-03T05:00:00-05:00").getTime());
  });

  it.each([
    "Dec 3, 2026 10:05",
    "December 3, 2026",
    "3 Dec 2026 10:05:09 GMT",
    "Thu, 03 Dec 2026 10:05:09 GMT",
    "2026/12/03",
    "12/03/2026",
  ])("another string is read by Date: %s", text => {
    expect(toDate(text).getTime()).toBe(new Date(text).getTime());
  });

  it("the year 0099 and 9999", () => {
    expect(toDate("0099-01-01").getFullYear()).toBe(99);
    expect(toDate("9999-12-31T23:59:59").getFullYear()).toBe(9999);
  });

  it("an object with toDate() is converted", () => {
    expect(toDate({ toDate: () => new Date(2026, 0, 2) }).getTime()).toBe(new Date(2026, 0, 2).getTime());
    expect(toDate({ toDate: () => new Date(NaN) })).toBe(null);
  });

  it("every day of a leap year exists, every day of a year after it", () => {
    let count = 0;
    for (let day = new Date(2024, 0, 1); day.getFullYear() === 2024; day.setDate(day.getDate() + 1)) {
      const TEXT = formatDate(day, "YYYY-MM-DD");
      expect(parts(toDate(TEXT)).slice(0, 10)).toBe(TEXT);
      count++;
    }
    expect(count).toBe(366);
  });

  it("the days after the last day of every month do not exist", () => {
    const LAST = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    LAST.forEach((last, month) => {
      const MM = String(month + 1).padStart(2, "0");
      expect(toDate(`2026-${ MM }-${ last }`)).not.toBe(null);
      expect(toDate(`2026-${ MM }-${ last + 1 }`)).toBe(null);
    });
    expect(toDate("2024-02-29")).not.toBe(null);
    expect(toDate("2024-02-30")).toBe(null);
  });
});

describe("parseDateByFormat", () => {
  useTimeZone("Europe/Berlin");

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 15, 12, 0, 0));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["03.12.2026", "DD.MM.YYYY", "2026-12-03 00:00:00.000"],
    ["3.12.2026", "DD.MM.YYYY", "2026-12-03 00:00:00.000"],
    ["3.1.2026", "D.M.YYYY", "2026-01-03 00:00:00.000"],
    ["03.12.2026 10:05", "DD.MM.YYYY HH:mm", "2026-12-03 10:05:00.000"],
    ["03.12.2026 10:05:09", "DD.MM.YYYY HH:mm:ss", "2026-12-03 10:05:09.000"],
    ["03.12.2026 10:05:09.123", "DD.MM.YYYY HH:mm:ss.SSS", "2026-12-03 10:05:09.123"],
    ["2026-12-03", "YYYY-MM-DD", "2026-12-03 00:00:00.000"],
    ["2026-12-03T10:05", "YYYY-MM-DD[T]HH:mm", "2026-12-03 10:05:00.000"],
    ["12/03/2026", "MM/DD/YYYY", "2026-12-03 00:00:00.000"],
    ["20261203", "YYYYMMDD", "2026-12-03 00:00:00.000"],
    ["20261203100509", "YYYYMMDDHHmmss", "2026-12-03 10:05:09.000"],
    ["03-12-26", "DD-MM-YY", "2026-12-03 00:00:00.000"],
    ["03.12.2026, 10:05 Uhr", "DD.MM.YYYY, HH:mm [Uhr]", "2026-12-03 10:05:00.000"],
    ["Date: 03.12.2026", "[Date:] DD.MM.YYYY", "2026-12-03 00:00:00.000"],
    ["1.1.2026 7:5", "D.M.YYYY H:m", "2026-01-01 07:05:00.000"],
    ["2026-12", "YYYY-MM", "2026-12-01 00:00:00.000"],
    ["2026", "YYYY", "2026-01-01 00:00:00.000"],
  ])("%s by %s", (text, format, expected) => {
    expect(parts(parseDateByFormat(text, format))).toBe(expected);
  });

  it("a missing year is the current year, a missing month and day are the current ones as long as no bigger part is given", () => {
    expect(parts(parseDateByFormat("10:30", "HH:mm"))).toBe("2026-06-15 10:30:00.000");
    expect(parts(parseDateByFormat("15", "DD"))).toBe("2026-06-15 00:00:00.000");
    expect(parts(parseDateByFormat("03.12.", "DD.MM."))).toBe("2026-12-03 00:00:00.000");
    expect(parts(parseDateByFormat("12", "MM"))).toBe("2026-12-01 00:00:00.000");
    expect(parts(parseDateByFormat("03.2027", "MM.YYYY"))).toBe("2027-03-01 00:00:00.000");
  });

  it("two digit years: 69-99 are 19xx, 00-68 are 20xx", () => {
    expect(parseDateByFormat("1.1.68", "D.M.YY").getFullYear()).toBe(2068);
    expect(parseDateByFormat("1.1.69", "D.M.YY").getFullYear()).toBe(1969);
    expect(parseDateByFormat("1.1.99", "D.M.YY").getFullYear()).toBe(1999);
    expect(parseDateByFormat("1.1.00", "D.M.YY").getFullYear()).toBe(2000);
    expect(parseDateByFormat("1.1.26", "D.M.YYYY").getFullYear()).toBe(2026);
  });

  it.each([
    ["12:00 AM", "00:00"],
    ["12:30 AM", "00:30"],
    ["1:00 AM", "01:00"],
    ["11:59 AM", "11:59"],
    ["12:00 PM", "12:00"],
    ["1:00 PM", "13:00"],
    ["11:59 PM", "23:59"],
    ["11:59 pm", "23:59"],
    ["11:59 p.m.", "23:59"],
    ["7 am", "07:00"],
  ])("12 hours: %s", (text, expected) => {
    const FORMAT = text.includes(":") ? "h:mm A" : "h A";
    expect(formatDate(parseDateByFormat(text, FORMAT), "HH:mm")).toBe(expected);
  });

  it("24 as k is midnight", () => {
    expect(formatDate(parseDateByFormat("24:00", "kk:mm"), "HH:mm")).toBe("00:00");
    expect(formatDate(parseDateByFormat("13:00", "kk:mm"), "HH:mm")).toBe("13:00");
  });

  it("an offset", () => {
    expect(parseDateByFormat("2026-12-03 10:05 +01:00", "YYYY-MM-DD HH:mm Z").getTime()).toBe(Date.UTC(2026, 11, 3, 9, 5));
    expect(parseDateByFormat("2026-12-03 10:05 -0500", "YYYY-MM-DD HH:mm ZZ").getTime()).toBe(Date.UTC(2026, 11, 3, 15, 5));
    expect(parseDateByFormat("2026-12-03 10:05 Z", "YYYY-MM-DD HH:mm Z").getTime()).toBe(Date.UTC(2026, 11, 3, 10, 5));
  });

  it("a timestamp", () => {
    expect(parseDateByFormat("1764756309", "X").getTime()).toBe(1764756309000);
    expect(parseDateByFormat("1764756309123", "x").getTime()).toBe(1764756309123);
    expect(parseDateByFormat("1764756309.5", "X").getTime()).toBe(1764756309500);
  });

  it("milliseconds", () => {
    expect(parseDateByFormat("10:05:09.5", "HH:mm:ss.S").getMilliseconds()).toBe(500);
    expect(parseDateByFormat("10:05:09.05", "HH:mm:ss.SS").getMilliseconds()).toBe(50);
    expect(parseDateByFormat("10:05:09.123", "HH:mm:ss.SSS").getMilliseconds()).toBe(123);
    expect(parseDateByFormat("10:05:09.123456", "HH:mm:ss.SSSSSS").getMilliseconds()).toBe(123);
  });

  it("the text can have more characters between the parts (not strict, like moment)", () => {
    expect(parts(parseDateByFormat("03/12/2026", "DD.MM.YYYY"))).toBe("2026-12-03 00:00:00.000");
    expect(parts(parseDateByFormat("03 - 12 - 2026", "DD.MM.YYYY"))).toBe("2026-12-03 00:00:00.000");
    expect(parts(parseDateByFormat("03.12.2026 and more text", "DD.MM.YYYY"))).toBe("2026-12-03 00:00:00.000");
  });

  it("a Date is returned as it is", () => {
    const DATE = new Date(2026, 0, 2, 3, 4);
    expect(parseDateByFormat(DATE, "DD.MM.YYYY").getTime()).toBe(DATE.getTime());
    expect(parseDateByFormat(new Date(NaN), "DD.MM.YYYY")).toBe(null);
  });

  it.each([
    ["", "DD.MM.YYYY"],
    [null, "DD.MM.YYYY"],
    [undefined, "DD.MM.YYYY"],
    ["abc", "DD.MM.YYYY"],
    ["...", "DD.MM.YYYY"],
    ["03.12.2026", ""],
    ["03.12.2026", null],
    ["03.12.2026", undefined],
    ["03.12.2026", "ñ ü ! ?"],
    ["32.12.2026", "DD.MM.YYYY"],
    ["00.12.2026", "DD.MM.YYYY"],
    ["31.04.2026", "DD.MM.YYYY"],
    ["29.02.2026", "DD.MM.YYYY"],
    ["30.02.2024", "DD.MM.YYYY"],
    ["03.13.2026", "DD.MM.YYYY"],
    ["03.00.2026", "DD.MM.YYYY"],
    ["03.12.2026 24:01", "DD.MM.YYYY HH:mm"],
    ["03.12.2026 25:00", "DD.MM.YYYY HH:mm"],
    ["03.12.2026 10:60", "DD.MM.YYYY HH:mm"],
    ["03.12.2026 10:05:60", "DD.MM.YYYY HH:mm:ss"],
    ["Foo", "MMMM"],
    ["Foo 2026", "MMMM YYYY"],
  ])("invalid: %s by %s", (text, format) => {
    expect(parseDateByFormat(text, format)).toBe(null);
  });

  it("the leap day", () => {
    expect(parts(parseDateByFormat("29.02.2024", "DD.MM.YYYY"))).toBe("2024-02-29 00:00:00.000");
    expect(parts(parseDateByFormat("29.02.2000", "DD.MM.YYYY"))).toBe("2000-02-29 00:00:00.000");
    expect(parseDateByFormat("29.02.1900", "DD.MM.YYYY")).toBe(null);
    expect(parseDateByFormat("29.02.2100", "DD.MM.YYYY")).toBe(null);
  });

  it("a round trip: format and parse give the same moment", () => {
    const FORMATS = ["DD.MM.YYYY HH:mm:ss.SSS", "YYYY-MM-DD[T]HH:mm:ss.SSSZ", "x", "YYYYMMDDHHmmssSSS", "MM/DD/YYYY h:mm:ss.SSS A"];
    for (const date of [new Date(2026, 0, 1, 0, 0, 0, 0), new Date(2026, 11, 31, 23, 59, 59, 999), new Date(2024, 1, 29, 12, 30, 15, 500), new Date(2026, 2, 29, 3, 0, 0, 1), new Date(2026, 9, 25, 2, 30, 0, 0)]) {
      for (const format of FORMATS) {
        expect(parseDateByFormat(formatDate(date, format), format).getTime()).toBe(date.getTime());
      }
    }
  });
});

describe("parseDateByFormat: the names of the months in all languages", () => {
  useTimeZone("UTC");

  it.each(LANGUAGES)("%s: every month, long and short, alone and with a day", language => {
    for (let month = 0; month < 12; month++) {
      const DATE = new Date(2026, month, 5);
      for (const format of ["D MMMM YYYY", "D MMM YYYY", "MMMM D, YYYY", "MMM D, YYYY", "DD. MMMM YYYY", "MMMM"]) {
        const TEXT = formatDate(DATE, format, { locale: language });
        const RESULT = parseDateByFormat(TEXT, format, { locale: language });
        const EXPECTED = format === "MMMM" ? { month } : { month, date: 5, year: 2026 };
        const ACTUAL = format === "MMMM" ?
          { month: RESULT?.getMonth() } :
          { month: RESULT?.getMonth(), date: RESULT?.getDate(), year: RESULT?.getFullYear() };
        expect([language, format, TEXT, ACTUAL]).toEqual([language, format, TEXT, EXPECTED]);
      }
    }
  });

  it.each(LANGUAGES)("%s: the name in capital letters, small letters and without the point at the end", language => {
    for (let month = 0; month < 12; month++) {
      const TEXT = formatDate(new Date(2026, month, 5), "D MMM YYYY", { locale: language });
      expect(parseDateByFormat(TEXT.toUpperCase(), "D MMM YYYY", { locale: language })?.getMonth()).toBe(month);
      expect(parseDateByFormat(TEXT.toLowerCase(), "D MMM YYYY", { locale: language })?.getMonth()).toBe(month);
      expect(parseDateByFormat(TEXT.replace(/\.(?= )/, ""), "D MMM YYYY", { locale: language })?.getMonth()).toBe(month);
    }
  });

  it("English names are also read in another language", () => {
    expect(parseDateByFormat("5 March 2026", "D MMMM YYYY", { locale: "de" }).getMonth()).toBe(2);
    expect(parseDateByFormat("5 Mar 2026", "D MMM YYYY", { locale: "ru" }).getMonth()).toBe(2);
  });

  it("the names of the other language are not read", () => {
    expect(parseDateByFormat("5 Dezember 2026", "D MMMM YYYY", { locale: "en" })).toBe(null);
    expect(parseDateByFormat("5 декабря 2026", "D MMMM YYYY", { locale: "de" })).toBe(null);
  });

  it("German", () => {
    expect(parts(parseDateByFormat("5. März 2026", "D. MMMM YYYY", { locale: "de" }))).toBe("2026-03-05 00:00:00.000");
    expect(parts(parseDateByFormat("5. Dez. 2026", "D. MMM YYYY", { locale: "de" }))).toBe("2026-12-05 00:00:00.000");
  });

  it("Russian: the genitive and the nominative", () => {
    expect(parseDateByFormat("5 марта 2026", "D MMMM YYYY", { locale: "ru" }).getMonth()).toBe(2);
    expect(parseDateByFormat("март 2026", "MMMM YYYY", { locale: "ru" }).getMonth()).toBe(2);
  });

  it("a weekday in the text is skipped", () => {
    expect(parts(parseDateByFormat("Donnerstag, 03. Dezember 2026", "dddd, DD. MMMM YYYY", { locale: "de" }))).toBe("2026-12-03 00:00:00.000");
    expect(parts(parseDateByFormat("четверг, 03. декабря 2026", "dddd, DD. MMMM YYYY", { locale: "ru" }))).toBe("2026-12-03 00:00:00.000");
  });

  it("a full round trip of formatDate and parseDateByFormat in every language", () => {
    for (const language of LANGUAGES) {
      const FORMAT = "dddd, DD. MMMM YYYY, HH:mm";
      const TEXT = formatDate("2026-12-03T10:05", FORMAT, { locale: language });
      expect([language, parts(parseDateByFormat(TEXT, FORMAT, { locale: language }))]).toEqual([language, "2026-12-03 10:05:00.000"]);
    }
  });
});
