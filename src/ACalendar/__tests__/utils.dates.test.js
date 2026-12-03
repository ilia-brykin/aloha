import {
  describe,
  expect,
  it,
} from "vitest";

import {
  countOccurrencesBefore,
  getOccurrences,
  getWeekDays,
  getWeekNumber,
  getWeeks,
  normalizeEventItem,
  normalizeRecurrence,
  toCalendarDate,
  toDayKey,
} from "../utils/utils";

import {
  useTimeZone,
} from "../../utils/__tests__/utilsDate.helpers";

const KEYS = { keyId: "id", keyLabel: "label", keyStart: "start", keyEnd: "end", keyColor: "color", keyIsAllDay: "isAllDay", keyRecurrence: "recurrence" };

const occurrences = ({ start, end, recurrence, from, to }) => getOccurrences({
  start,
  end: end || start,
  recurrence: normalizeRecurrence(recurrence),
  rangeStart: from,
  rangeEnd: to,
}).map(item => item.date);

describe.each(["UTC", "Europe/Berlin", "America/New_York", "Pacific/Auckland"])("calendar dates (%s)", zone => {
  useTimeZone(zone);

  describe("toCalendarDate and toDayKey", () => {
    it.each([null, undefined, "", "garbage", "2026-02-30", NaN, new Date(NaN)])("%s is not a date", value => {
      expect(toCalendarDate(value)).toBe(null);
      expect(toDayKey(value)).toBe(undefined);
    });

    it("a day key of a string, a Date and a timestamp", () => {
      expect(toDayKey("2026-12-03")).toBe("2026-12-03");
      expect(toDayKey("2026-12-03T23:59:59")).toBe("2026-12-03");
      expect(toDayKey("2026-12-03T00:00:00")).toBe("2026-12-03");
      expect(toDayKey(new Date(2026, 11, 3, 23, 59))).toBe("2026-12-03");
      expect(toDayKey(new Date(2026, 11, 3, 0, 0))).toBe("2026-12-03");
      expect(toDayKey(new Date(2026, 11, 3, 12).getTime())).toBe("2026-12-03");
    });

    it("a new Date is returned", () => {
      const ORIGINAL = new Date(2026, 0, 1);
      expect(toCalendarDate(ORIGINAL)).not.toBe(ORIGINAL);
      expect(toCalendarDate(ORIGINAL).getTime()).toBe(ORIGINAL.getTime());
    });
  });

  describe("getWeeks", () => {
    it("always 6 weeks of 7 days", () => {
      for (let month = 0; month < 12; month++) {
        const WEEKS = getWeeks({ month: new Date(2026, month, 1) });
        expect(WEEKS).toHaveLength(6);
        WEEKS.forEach(week => expect(week).toHaveLength(7));
      }
    });

    it("the days are one after another without gaps", () => {
      for (const firstDayOfWeek of [0, 1, 6]) {
        for (let month = 0; month < 12; month++) {
          const DAYS = getWeeks({ month: new Date(2026, month, 15), firstDayOfWeek }).flat();
          for (let index = 1; index < DAYS.length; index++) {
            const EXPECTED = new Date(DAYS[index - 1].date);
            EXPECTED.setDate(EXPECTED.getDate() + 1);
            expect(DAYS[index].key).toBe(toDayKey(EXPECTED));
          }
        }
      }
    });

    it("the first day is the first day of the week", () => {
      expect(getWeeks({ month: new Date(2026, 11, 15), firstDayOfWeek: 1 })[0][0].key).toBe("2026-11-30");
      expect(getWeeks({ month: new Date(2026, 11, 15), firstDayOfWeek: 0 })[0][0].key).toBe("2026-11-29");
      expect(getWeeks({ month: new Date(2026, 11, 15), firstDayOfWeek: 6 })[0][0].key).toBe("2026-11-28");
      expect(getWeeks({ month: new Date(2026, 2, 15), firstDayOfWeek: 1 })[0][0].key).toBe("2026-02-23");
    });

    it("a month that starts on the first day of the week has no days before it", () => {
      // 2026-06-01 is a Monday
      const FIRST = getWeeks({ month: new Date(2026, 5, 15), firstDayOfWeek: 1 })[0][0];
      expect(FIRST.key).toBe("2026-06-01");
      expect(FIRST.isCurrentMonth).toBe(true);
    });

    it("the days of the month are marked", () => {
      const DAYS = getWeeks({ month: new Date(2026, 1, 10), firstDayOfWeek: 1 }).flat();
      expect(DAYS.filter(day => day.isCurrentMonth)).toHaveLength(28);
      expect(DAYS.filter(day => day.isCurrentMonth)[0].key).toBe("2026-02-01");
      expect(DAYS.filter(day => day.isCurrentMonth).at(-1).key).toBe("2026-02-28");
      expect(getWeeks({ month: new Date(2024, 1, 10) }).flat().filter(day => day.isCurrentMonth)).toHaveLength(29);
    });

    it("the weekend is Saturday and Sunday", () => {
      const DAYS = getWeeks({ month: new Date(2026, 11, 15), firstDayOfWeek: 1 }).flat();
      DAYS.forEach(day => expect(day.isWeekend).toBe(day.date.getDay() === 0 || day.date.getDay() === 6));
      expect(DAYS.filter(day => day.isWeekend)).toHaveLength(12);
    });

    it("the days are Date objects of the local day, the field day is the number of the day", () => {
      const DAYS = getWeeks({ month: new Date(2026, 11, 15) }).flat();
      DAYS.forEach(day => {
        expect(day.date).toBeInstanceOf(Date);
        expect(day.day).toBe(day.date.getDate());
        expect(day.date.getHours()).toBe(0);
        expect(day.date.getMinutes()).toBe(0);
      });
    });

    it("the days over the changes of summer time are all there and at midnight", () => {
      for (const month of [2, 3, 9, 10]) {
        const DAYS = getWeeks({ month: new Date(2026, month, 15) }).flat();
        expect(new Set(DAYS.map(day => day.key)).size).toBe(42);
        DAYS.forEach(day => expect(day.date.getHours()).toBe(0));
      }
    });

    it("a month as a string", () => {
      expect(getWeeks({ month: "2026-12-15" })[0][0].key).toBe("2026-11-30");
    });
  });

  describe("getWeekDays", () => {
    it("7 days from the first day of the week", () => {
      expect(getWeekDays({ date: new Date(2026, 11, 3), firstDayOfWeek: 1 }).map(day => day.key))
        .toEqual(["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"]);
      expect(getWeekDays({ date: new Date(2026, 11, 3), firstDayOfWeek: 0 }).map(day => day.key)[0]).toBe("2026-11-29");
    });

    it("the week over the end of a year", () => {
      expect(getWeekDays({ date: new Date(2026, 11, 31), firstDayOfWeek: 1 }).map(day => day.key))
        .toEqual(["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"]);
    });

    it("a Sunday belongs to the week that started on Monday", () => {
      expect(getWeekDays({ date: new Date(2026, 11, 6), firstDayOfWeek: 1 })[0].key).toBe("2026-11-30");
      expect(getWeekDays({ date: new Date(2026, 11, 6), firstDayOfWeek: 0 })[0].key).toBe("2026-12-06");
    });

    it("the week over the change to summer time", () => {
      const KEYS_WEEK = getWeekDays({ date: new Date(2026, 2, 29), firstDayOfWeek: 1 }).map(day => day.key);
      expect(KEYS_WEEK).toEqual(["2026-03-23", "2026-03-24", "2026-03-25", "2026-03-26", "2026-03-27", "2026-03-28", "2026-03-29"]);
    });

    it("every day of a year is in exactly one week of 7 days", () => {
      const SEEN = new Set();
      for (let day = new Date(2026, 0, 1); day.getFullYear() === 2026; day.setDate(day.getDate() + 7)) {
        const WEEK = getWeekDays({ date: day, firstDayOfWeek: 1 });
        expect(WEEK).toHaveLength(7);
        expect(WEEK[0].date.getDay()).toBe(1);
        WEEK.forEach(item => {
          expect(SEEN.has(item.key)).toBe(false);
          SEEN.add(item.key);
        });
      }
    });
  });

  describe("getWeekNumber", () => {
    const week = (year, month, day) => getWeekNumber(getWeekDays({ date: new Date(year, month, day), firstDayOfWeek: 1 }));

    it.each([
      [2026, 0, 1, 1],
      [2026, 0, 5, 2],
      [2026, 2, 10, 11],
      [2026, 11, 28, 53],
      [2026, 11, 31, 53],
      [2027, 0, 1, 53],
      [2027, 0, 4, 1],
      [2024, 11, 30, 1],
      [2021, 0, 3, 53],
      [2020, 11, 31, 53],
      [2022, 0, 2, 52],
    ])("%s-%s-%s is in the week %s", (year, month, day, expected) => {
      expect(week(year, month, day)).toBe(expected);
    });

    it("a row without a Thursday has the week of its first day", () => {
      const FRIDAY = { date: new Date(2026, 11, 4) };
      expect(getWeekNumber([FRIDAY])).toBe(49);
    });

    it("an empty row has no week", () => {
      expect(getWeekNumber([])).toBe(undefined);
    });
  });

  describe("normalizeEventItem", () => {
    it("the start and the end are Dates, the days are keys", () => {
      const EVENT = normalizeEventItem({ item: { id: 1, label: "A", start: "2026-12-03T10:00", end: "2026-12-04T11:30" }, index: 0, keys: KEYS, colorDefault: "primary" });
      expect(EVENT.start.getTime()).toBe(new Date(2026, 11, 3, 10, 0).getTime());
      expect(EVENT.end.getTime()).toBe(new Date(2026, 11, 4, 11, 30).getTime());
      expect(EVENT.startDay).toBe("2026-12-03");
      expect(EVENT.endDay).toBe("2026-12-04");
      expect(EVENT.startTime).toBe(new Date(2026, 11, 3, 10, 0).getTime());
    });

    it("start and end are separate objects", () => {
      const EVENT = normalizeEventItem({ item: { id: 1, start: "2026-12-03T10:00" }, index: 0, keys: KEYS, colorDefault: "primary" });
      expect(EVENT.end).not.toBe(EVENT.start);
      expect(EVENT.end.getTime()).toBe(EVENT.start.getTime());
    });

    it("an end before the start is the start", () => {
      const EVENT = normalizeEventItem({ item: { id: 1, start: "2026-12-03T10:00", end: "2026-12-03T09:00" }, index: 0, keys: KEYS, colorDefault: "primary" });
      expect(EVENT.end.getTime()).toBe(EVENT.start.getTime());
    });

    it("an event without a valid start is skipped", () => {
      expect(normalizeEventItem({ item: { id: 1, start: "garbage" }, index: 0, keys: KEYS, colorDefault: "primary" })).toBe(undefined);
      expect(normalizeEventItem({ item: { id: 1 }, index: 0, keys: KEYS, colorDefault: "primary" })).toBe(undefined);
      expect(normalizeEventItem({ item: { id: 1, start: "" }, index: 0, keys: KEYS, colorDefault: "primary" })).toBe(undefined);
    });

    it("a Date, a timestamp and an offset", () => {
      const DATE = new Date(2026, 11, 3, 10, 0);
      expect(normalizeEventItem({ item: { start: DATE }, index: 0, keys: KEYS }).start.getTime()).toBe(DATE.getTime());
      expect(normalizeEventItem({ item: { start: DATE.getTime() }, index: 0, keys: KEYS }).start.getTime()).toBe(DATE.getTime());
      expect(normalizeEventItem({ item: { start: "2026-12-03T10:00:00Z" }, index: 0, keys: KEYS }).start.getTime()).toBe(Date.UTC(2026, 11, 3, 10));
    });

    it("an end that is only a date has the midnight", () => {
      const EVENT = normalizeEventItem({ item: { start: "2026-12-03", end: "2026-12-05", isAllDay: true }, index: 0, keys: KEYS });
      expect(EVENT.startDay).toBe("2026-12-03");
      expect(EVENT.endDay).toBe("2026-12-05");
    });
  });

  describe("getOccurrences", () => {
    it("daily", () => {
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily" }, from: "2026-03-01", to: "2026-03-05" }))
        .toEqual(["2026-03-01", "2026-03-02", "2026-03-03", "2026-03-04", "2026-03-05"]);
    });

    it("every 3 days", () => {
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily", interval: 3 }, from: "2026-03-01", to: "2026-03-12" }))
        .toEqual(["2026-03-01", "2026-03-04", "2026-03-07", "2026-03-10"]);
    });

    it("weekly", () => {
      expect(occurrences({ start: "2026-03-02T09:00", recurrence: { frequency: "weekly" }, from: "2026-03-01", to: "2026-03-31" }))
        .toEqual(["2026-03-02", "2026-03-09", "2026-03-16", "2026-03-23", "2026-03-30"]);
    });

    it("weekly on Monday and Wednesday", () => {
      expect(occurrences({ start: "2026-03-02T09:00", recurrence: { frequency: "weekly", weekdays: [1, 3] }, from: "2026-03-01", to: "2026-03-15" }))
        .toEqual(["2026-03-02", "2026-03-04", "2026-03-09", "2026-03-11"]);
    });

    it("every second week on Friday and Sunday", () => {
      expect(occurrences({ start: "2026-03-06T09:00", recurrence: { frequency: "weekly", interval: 2, weekdays: [5, 0] }, from: "2026-03-01", to: "2026-04-05" }))
        .toEqual(["2026-03-06", "2026-03-15", "2026-03-20", "2026-03-29", "2026-04-03"]);
    });

    it("weekly: the hour stays the same over the change of summer time", () => {
      const RESULT = getOccurrences({
        start: "2026-03-23T09:00",
        end: "2026-03-23T10:00",
        recurrence: normalizeRecurrence({ frequency: "weekly", weekdays: [1] }),
        rangeStart: "2026-03-23",
        rangeEnd: "2026-04-13",
      });
      expect(RESULT).toHaveLength(4);
      RESULT.forEach(item => {
        expect(item.start.getHours()).toBe(9);
        expect(item.end.getHours()).toBe(10);
      });
    });

    it("daily: the hour stays the same over the changes of summer time", () => {
      const RESULT = getOccurrences({
        start: "2026-03-20T09:00",
        end: "2026-03-20T09:30",
        recurrence: normalizeRecurrence({ frequency: "daily" }),
        rangeStart: "2026-03-20",
        rangeEnd: "2026-04-05",
      });
      expect(RESULT).toHaveLength(17);
      RESULT.forEach(item => expect(item.start.getHours()).toBe(9));
    });

    it("monthly on the 31st uses the last day of a shorter month", () => {
      expect(occurrences({ start: "2026-01-31T09:00", recurrence: { frequency: "monthly" }, from: "2026-01-01", to: "2026-06-30" }))
        .toEqual(["2026-01-31", "2026-02-28", "2026-03-31", "2026-04-30", "2026-05-31", "2026-06-30"]);
    });

    it("monthly on the 29th, 30th", () => {
      expect(occurrences({ start: "2026-01-29T09:00", recurrence: { frequency: "monthly" }, from: "2026-01-01", to: "2026-03-31" }))
        .toEqual(["2026-01-29", "2026-02-28", "2026-03-29"]);
      expect(occurrences({ start: "2024-01-30T09:00", recurrence: { frequency: "monthly" }, from: "2024-01-01", to: "2024-03-31" }))
        .toEqual(["2024-01-30", "2024-02-29", "2024-03-30"]);
    });

    it("yearly on the leap day", () => {
      expect(occurrences({ start: "2024-02-29T09:00", recurrence: { frequency: "yearly" }, from: "2024-01-01", to: "2028-12-31" }))
        .toEqual(["2024-02-29", "2025-02-28", "2026-02-28", "2027-02-28", "2028-02-29"]);
    });

    it("yearly", () => {
      expect(occurrences({ start: "2020-12-03T09:00", recurrence: { frequency: "yearly" }, from: "2026-01-01", to: "2028-12-31" }))
        .toEqual(["2026-12-03", "2027-12-03", "2028-12-03"]);
    });

    it("count", () => {
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily", count: 3 }, from: "2026-03-01", to: "2026-03-31" }))
        .toEqual(["2026-03-01", "2026-03-02", "2026-03-03"]);
    });

    it("until is the last day", () => {
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily", until: "2026-03-03" }, from: "2026-03-01", to: "2026-03-31" }))
        .toEqual(["2026-03-01", "2026-03-02", "2026-03-03"]);
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily", until: new Date(2026, 2, 3, 23, 59) }, from: "2026-03-01", to: "2026-03-31" }))
        .toEqual(["2026-03-01", "2026-03-02", "2026-03-03"]);
    });

    it("exceptions are skipped but counted", () => {
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily", count: 4, exceptions: ["2026-03-02"] }, from: "2026-03-01", to: "2026-03-31" }))
        .toEqual(["2026-03-01", "2026-03-03", "2026-03-04"]);
    });

    it("the range", () => {
      expect(occurrences({ start: "2026-03-01T09:00", recurrence: { frequency: "daily" }, from: "2026-03-10", to: "2026-03-12" }))
        .toEqual(["2026-03-10", "2026-03-11", "2026-03-12"]);
    });

    it("an occurrence that begins before the range and ends in it", () => {
      const RESULT = getOccurrences({
        start: "2026-03-01T22:00",
        end: "2026-03-02T02:00",
        recurrence: normalizeRecurrence({ frequency: "daily" }),
        rangeStart: "2026-03-10",
        rangeEnd: "2026-03-10",
      });
      expect(RESULT.map(item => item.date)).toEqual(["2026-03-09", "2026-03-10"]);
    });

    it("the length of an occurrence is the length of the first one", () => {
      const RESULT = getOccurrences({
        start: "2026-03-02T09:00",
        end: "2026-03-02T10:45",
        recurrence: normalizeRecurrence({ frequency: "weekly" }),
        rangeStart: "2026-03-01",
        rangeEnd: "2026-03-31",
      });
      RESULT.forEach(item => expect(item.end.getTime() - item.start.getTime()).toBe(105 * 60000));
    });

    it("the occurrences are Dates and independent objects", () => {
      const RESULT = getOccurrences({
        start: "2026-03-02T09:00",
        end: "2026-03-02T10:00",
        recurrence: normalizeRecurrence({ frequency: "daily" }),
        rangeStart: "2026-03-02",
        rangeEnd: "2026-03-03",
      });
      expect(RESULT[0].start).toBeInstanceOf(Date);
      expect(RESULT[0].start).not.toBe(RESULT[1].start);
      RESULT[0].start.setFullYear(2000);
      expect(RESULT[1].start.getFullYear()).toBe(2026);
    });

    it("a long series stops at the limit and does not block", () => {
      const RESULT = occurrences({ start: "2000-01-01T09:00", recurrence: { frequency: "daily" }, from: "2000-01-01", to: "2100-01-01" });
      expect(RESULT.length).toBeLessThanOrEqual(10000);
      expect(RESULT.length).toBeGreaterThan(9000);
    });

    it("a rule that is not valid gives no rule", () => {
      expect(normalizeRecurrence({ frequency: "hourly" })).toBe(undefined);
      expect(normalizeRecurrence(null)).toBe(undefined);
    });
  });

  describe("countOccurrencesBefore", () => {
    it("counts the occurrences before a day", () => {
      const RULE = normalizeRecurrence({ frequency: "daily" });
      expect(countOccurrencesBefore({ start: "2026-03-01T09:00", recurrence: RULE, dayKey: "2026-03-01" })).toBe(0);
      expect(countOccurrencesBefore({ start: "2026-03-01T09:00", recurrence: RULE, dayKey: "2026-03-02" })).toBe(1);
      expect(countOccurrencesBefore({ start: "2026-03-01T09:00", recurrence: RULE, dayKey: "2026-03-11" })).toBe(10);
    });

    it("the exceptions count too", () => {
      const RULE = normalizeRecurrence({ frequency: "daily", exceptions: ["2026-03-03"] });
      expect(countOccurrencesBefore({ start: "2026-03-01T09:00", recurrence: RULE, dayKey: "2026-03-05" })).toBe(4);
    });

    it("count limits it", () => {
      const RULE = normalizeRecurrence({ frequency: "daily", count: 3 });
      expect(countOccurrencesBefore({ start: "2026-03-01T09:00", recurrence: RULE, dayKey: "2026-03-31" })).toBe(3);
    });

    it("weekly with weekdays", () => {
      const RULE = normalizeRecurrence({ frequency: "weekly", weekdays: [1, 3] });
      expect(countOccurrencesBefore({ start: "2026-03-02T09:00", recurrence: RULE, dayKey: "2026-03-11" })).toBe(3);
    });

    it("monthly on the 31st", () => {
      const RULE = normalizeRecurrence({ frequency: "monthly" });
      expect(countOccurrencesBefore({ start: "2026-01-31T09:00", recurrence: RULE, dayKey: "2026-04-01" })).toBe(3);
    });
  });
});
