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
  startOfDate,
  toDate,
} from "../utilsDate";
import {
  useTimeZone,
} from "./utilsDate.helpers";

describe("utilsDate: the time zone is applied (check)", () => {
  useTimeZone("Europe/Berlin");

  it("the test zone is really used", () => {
    expect(new Date(2026, 0, 1).getTimezoneOffset()).toBe(-60);
    expect(new Date(2026, 6, 1).getTimezoneOffset()).toBe(-120);
  });
});

describe("utilsDate: Europe/Berlin (summer time)", () => {
  useTimeZone("Europe/Berlin");

  it("formats the offset", () => {
    expect(formatDate("2026-01-15T12:00")).toBe("2026-01-15T12:00:00+01:00");
    expect(formatDate("2026-07-15T12:00")).toBe("2026-07-15T12:00:00+02:00");
    expect(formatDate("2026-07-15T12:00", "ZZ")).toBe("+0200");
  });

  it("a string without an offset is the local time", () => {
    expect(toDate("2026-07-15").getTime()).toBe(Date.UTC(2026, 6, 14, 22, 0, 0));
    expect(toDate("2026-07-15T12:00").getTime()).toBe(Date.UTC(2026, 6, 15, 10, 0, 0));
  });

  it("a string with an offset is an exact moment", () => {
    expect(toDate("2026-07-15T12:00:00Z").getTime()).toBe(Date.UTC(2026, 6, 15, 12, 0, 0));
    expect(toDate("2026-07-15T12:00:00+05:30").getTime()).toBe(Date.UTC(2026, 6, 15, 6, 30, 0));
    expect(toDate("2026-07-15T12:00:00-0330").getTime()).toBe(Date.UTC(2026, 6, 15, 15, 30, 0));
  });

  it("a day added over the change to summer time (2026-03-29) keeps the hour", () => {
    const DATE = addToDate("2026-03-28T12:00", 1, "day");
    expect(formatDate(DATE, "YYYY-MM-DD HH:mm")).toBe("2026-03-29 12:00");
    const NEXT = addToDate("2026-03-28T12:00", 2, "days");
    expect(formatDate(NEXT, "YYYY-MM-DD HH:mm")).toBe("2026-03-30 12:00");
  });

  it("a week added over the change to winter time (2026-10-25) keeps the hour", () => {
    expect(formatDate(addToDate("2026-10-20T08:30", 1, "week"), "YYYY-MM-DD HH:mm")).toBe("2026-10-27 08:30");
    expect(formatDate(addToDate("2026-10-27T08:30", -1, "week"), "YYYY-MM-DD HH:mm")).toBe("2026-10-20 08:30");
  });

  it("hours are exact times", () => {
    const DATE = addToDate("2026-03-29T00:00", 3, "hours");
    expect(formatDate(DATE, "HH:mm")).toBe("04:00");
    const BACK = addToDate("2026-10-25T00:00", 3, "hours");
    expect(formatDate(BACK, "HH:mm")).toBe("02:00");
  });

  it("a day of 23 and of 25 hours is one day", () => {
    expect(diffDates("2026-03-30T00:00", "2026-03-29T00:00", "days")).toBe(1);
    expect(diffDates("2026-10-26T00:00", "2026-10-25T00:00", "days")).toBe(1);
    expect(diffDates("2026-03-30T00:00", "2026-03-29T00:00", "hours")).toBe(23);
    expect(diffDates("2026-10-26T00:00", "2026-10-25T00:00", "hours")).toBe(25);
  });

  it("a week over the change is 7 days", () => {
    expect(diffDates("2026-04-01T00:00", "2026-03-25T00:00", "weeks")).toBe(1);
    expect(diffDates("2026-04-01T00:00", "2026-03-25T00:00", "days")).toBe(7);
  });

  it("start and end of a day on the days of the change", () => {
    expect(formatDate(startOfDate("2026-03-29T15:00", "day"), "HH:mm:ss")).toBe("00:00:00");
    expect(formatDate(endOfDate("2026-03-29T15:00", "day"), "HH:mm:ss.SSS")).toBe("23:59:59.999");
    expect(formatDate(endOfDate("2026-10-25T15:00", "day"), "HH:mm:ss.SSS")).toBe("23:59:59.999");
  });

  it("a time that does not exist (02:30 on 2026-03-29) is moved like in Date", () => {
    const DATE = toDate("2026-03-29T02:30");
    expect(formatDate(DATE, "YYYY-MM-DD")).toBe("2026-03-29");
    expect(DATE.getHours()).toBe(3);
  });

  it("the offset of utc", () => {
    expect(formatDate("2026-07-15T12:00", "YYYY-MM-DD[T]HH:mm:ss[Z]", { utc: true })).toBe("2026-07-15T10:00:00Z");
    expect(formatDate("2026-07-15T12:00", "Z", { utc: true })).toBe("+00:00");
  });
});

describe("utilsDate: Asia/Kolkata (a half hour offset)", () => {
  useTimeZone("Asia/Kolkata");

  it("formats the offset", () => {
    expect(formatDate("2026-07-15T12:00")).toBe("2026-07-15T12:00:00+05:30");
    expect(formatDate("2026-07-15T12:00", "ZZ")).toBe("+0530");
  });

  it("utc", () => {
    expect(formatDate("2026-07-15T12:00", "HH:mm", { utc: true })).toBe("06:30");
  });
});

describe("utilsDate: America/St_Johns (a negative half hour offset)", () => {
  useTimeZone("America/St_Johns");

  it("formats the offset", () => {
    expect(formatDate("2026-01-15T12:00")).toBe("2026-01-15T12:00:00-03:30");
    expect(formatDate("2026-07-15T12:00")).toBe("2026-07-15T12:00:00-02:30");
  });

  it("parses an offset", () => {
    expect(toDate("2026-01-15T12:00:00-03:30").getTime()).toBe(new Date(2026, 0, 15, 12, 0).getTime());
  });
});

describe("utilsDate: America/New_York", () => {
  useTimeZone("America/New_York");

  it("days over the change to summer time (2026-03-08)", () => {
    expect(formatDate(addToDate("2026-03-07T12:00", 1, "day"), "YYYY-MM-DD HH:mm")).toBe("2026-03-08 12:00");
    expect(diffDates("2026-03-09T00:00", "2026-03-08T00:00", "days")).toBe(1);
  });

  it("the day key of a late evening stays in the local day", () => {
    expect(formatDate("2026-12-31T23:30", "YYYY-MM-DD")).toBe("2026-12-31");
    expect(formatDate("2026-12-31T23:30", "YYYY-MM-DD", { utc: true })).toBe("2027-01-01");
  });
});

describe("utilsDate: Pacific/Auckland (the southern hemisphere)", () => {
  useTimeZone("Pacific/Auckland");

  it("summer time in January", () => {
    expect(formatDate("2026-01-15T12:00", "Z")).toBe("+13:00");
    expect(formatDate("2026-07-15T12:00", "Z")).toBe("+12:00");
  });

  it("start of the month", () => {
    expect(formatDate(startOfDate("2026-09-27T15:00", "month"), "YYYY-MM-DD HH:mm")).toBe("2026-09-01 00:00");
  });
});
