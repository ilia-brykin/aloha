/*
 * Dates without a library: parsing, formatting by tokens ("DD.MM.YYYY HH:mm"), arithmetic.
 * The tokens and the rules (an ISO string without an offset is the local time, a month is clamped to its last day,
 * the days follow the local calendar over the change to summer time) are the same as in moment.js,
 * the names of the months and of the days come from Intl.
 */

import ATranslationAPI from "../ATranslation/compositionAPI/ATranslationAPI";

const DEFAULT_LOCALE = "en";

// The language of the library (setLanguage, AI18nPlugin): the fallback when no language is given
const { language: LIBRARY_LANGUAGE } = ATranslationAPI();

/**
 * The language of the names of the months and of the days: the given one, else the current language of the library
 * (ATranslation), else English. Called in a computed or in a render function it follows the language of the library.
 *
 * @param {string} [locale]
 *
 * @returns {string}
 */
export function resolveLocale(locale) {
  return locale || LIBRARY_LANGUAGE.value || DEFAULT_LOCALE;
}

const MS = {
  second: 1000,
  minute: 60000,
  hour: 3600000,
  day: 86400000,
  week: 604800000,
};

const UNIT_ALIASES = {
  ms: "ms",
  millisecond: "ms",
  milliseconds: "ms",
  second: "second",
  seconds: "second",
  minute: "minute",
  minutes: "minute",
  hour: "hour",
  hours: "hour",
  day: "day",
  days: "day",
  week: "week",
  weeks: "week",
  month: "month",
  months: "month",
  year: "year",
  years: "year",
};

function normalizeUnit(unit) {
  const UNIT = UNIT_ALIASES[unit];
  if (!UNIT) {
    throw new Error(`Unsupported unit: ${ unit }`);
  }
  return UNIT;
}

/*
 * ---------------------------------------------------------------------------------------------------------------------
 * Calendar helpers
 */

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getDayOfYear(date) {
  return Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - new Date(date.getFullYear(), 0, 1)) / MS.day) + 1;
}

/** The ISO 8601 week (the week of the Thursday) and the year it belongs to. */
function getIsoWeekParts(date) {
  const THURSDAY = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  THURSDAY.setUTCDate(THURSDAY.getUTCDate() + 4 - (THURSDAY.getUTCDay() || 7));
  const YEAR_START = Date.UTC(THURSDAY.getUTCFullYear(), 0, 1);
  return {
    week: Math.ceil(((THURSDAY - YEAR_START) / MS.day + 1) / 7),
    year: THURSDAY.getUTCFullYear(),
  };
}

export function getIsoWeek(value) {
  return getIsoWeekParts(toDate(value) || new Date(NaN)).week;
}

/*
 * ---------------------------------------------------------------------------------------------------------------------
 * Parsing of a value
 */

const ISO_TIME = "(?:[T ](\\d\\d)(?::(\\d\\d)(?::(\\d\\d)(?:[.,](\\d+))?)?)?\\s*([Zz]|[+-]\\d\\d(?::?\\d\\d)?)?)?";
const ISO_TIME_BASIC = "(?:[T ](\\d\\d)(?:(\\d\\d)(?:(\\d\\d)(?:[.,](\\d+))?)?)?\\s*([Zz]|[+-]\\d\\d(?::?\\d\\d)?)?)?";
const ISO_EXTENDED = new RegExp(`^\\s*(\\d{4})(?:-(\\d\\d)(?:-(\\d\\d))?)?${ ISO_TIME }\\s*$`);
const ISO_BASIC = new RegExp(`^\\s*(\\d{4})(\\d\\d)(\\d\\d)${ ISO_TIME_BASIC }\\s*$`);

function parseOffset(text) {
  if (!text) {
    return undefined;
  }
  if (text.toUpperCase() === "Z") {
    return 0;
  }
  const MATCH = /^([+-])(\d\d)(?::?(\d\d))?$/.exec(text);
  return MATCH ? (MATCH[1] === "-" ? -1 : 1) * (Number(MATCH[2]) * 60 + Number(MATCH[3] || 0)) : undefined;
}

function isValidParts({ year, month, day, hours, minutes, seconds, ms }) {
  return month >= 0 && month <= 11 &&
    day >= 1 && day <= getDaysInMonth(year, month) &&
    (hours >= 0 && hours <= 23 || (hours === 24 && !minutes && !seconds && !ms)) &&
    minutes >= 0 && minutes <= 59 &&
    seconds >= 0 && seconds <= 59 &&
    ms >= 0 && ms <= 999;
}

/**
 * Creates a Date from the parts. The local time, or the time with an offset in minutes (the part of a string like "+01:00").
 * Returns null for parts that do not exist (the 30th of February, 25 o'clock).
 */
function createDate(parts, offset) {
  if (!isValidParts(parts)) {
    return null;
  }
  const { year, month, day, hours, minutes, seconds, ms } = parts;
  let date;
  if (offset === undefined) {
    date = new Date(2000, month, day, hours, minutes, seconds, ms);
    date.setFullYear(year);
  } else {
    date = new Date(Date.UTC(2000, month, day, hours, minutes, seconds, ms));
    date.setUTCFullYear(year);
    date = new Date(date.getTime() - offset * MS.minute);
  }
  return date;
}

function parseIsoString(text) {
  const MATCH = ISO_EXTENDED.exec(text) || ISO_BASIC.exec(text);
  if (!MATCH) {
    return undefined;
  }
  const [, year, month, day, hours, minutes, seconds, fraction, zone] = MATCH;
  return createDate({
    year: Number(year),
    month: month === undefined ? 0 : Number(month) - 1,
    day: day === undefined ? 1 : Number(day),
    hours: Number(hours || 0),
    minutes: Number(minutes || 0),
    seconds: Number(seconds || 0),
    ms: fraction ? Math.trunc(Number(`0.${ fraction }`) * 1000) : 0,
  }, parseOffset(zone));
}

// A string that looks like an ISO date, but does not exist (2025-02-30): Date would "correct" it, a library must not.
const ISO_LIKE = /^\s*\d{4}-\d\d-\d\d(?:[T ]\d\d(?::\d\d)?)?/;

/**
 * Converts a value to a new Date: a Date, a timestamp, an ISO 8601 string ("2025-03-05", "2025-03-05T13:30",
 * "2025-03-05T13:30:00Z"; without an offset it is the local time, also for a date), an object with toDate() or another
 * string that Date can read. Returns null for an empty or invalid value.
 *
 * @param {Date | number | string | { toDate: Function }} value
 *
 * @returns {Date | null}
 */
export function toDate(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }
  let date;
  if (value instanceof Date) {
    date = new Date(value.getTime());
  } else if (typeof value === "number") {
    date = new Date(value);
  } else if (typeof value === "string") {
    date = parseIsoString(value) ?? (ISO_LIKE.test(value) ? null : new Date(value));
  } else if (typeof value?.toDate === "function") {
    date = value.toDate();
  } else {
    return null;
  }
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

/*
 * ---------------------------------------------------------------------------------------------------------------------
 * Names of the months and of the days (Intl)
 */

const NAMES = new Map();

function getNames(locale) {
  const KEY = locale || DEFAULT_LOCALE;
  if (NAMES.has(KEY)) {
    return NAMES.get(KEY);
  }
  let names;
  const build = localeLocal => {
    const format = (options, date) => new Intl.DateTimeFormat(localeLocal, { ...options, timeZone: "UTC" }).format(date);
    const MONTHS = Array.from({ length: 12 }, (_, month) => new Date(Date.UTC(2023, month, 15)));
    // 2023-01-01 is a Sunday
    const DAYS = Array.from({ length: 7 }, (_, day) => new Date(Date.UTC(2023, 0, 1 + day)));
    // The month next to a day (ru: "3 декабря", not "декабрь"); in most languages it is the same word
    const formatInDate = (options, date) => new Intl.DateTimeFormat(localeLocal, { ...options, day: "numeric", timeZone: "UTC" })
      .formatToParts(date).find(part => part.type === "month")?.value;
    return {
      months: MONTHS.map(date => format({ month: "long" }, date)),
      monthsShort: MONTHS.map(date => format({ month: "short" }, date)),
      monthsInDate: MONTHS.map(date => formatInDate({ month: "long" }, date)),
      monthsShortInDate: MONTHS.map(date => formatInDate({ month: "short" }, date)),
      days: DAYS.map(date => format({ weekday: "long" }, date)),
      daysShort: DAYS.map(date => format({ weekday: "short" }, date)),
    };
  };
  try {
    names = build(KEY);
  } catch(e) {
    names = build(DEFAULT_LOCALE);
  }
  NAMES.set(KEY, names);
  return names;
}

/*
 * ---------------------------------------------------------------------------------------------------------------------
 * Formatting
 */

const FORMAT_TOKENS = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|DDDD|DDD|DD|D|dddd|ddd|dd|d|E|GGGG|GG|WW|W|Q|HH|H|hh|h|kk|k|mm|m|ss|s|S{1,9}|ZZ|Z|A|a|X|x|./g;

// A month after a day ("DD. MMMM YYYY", "D MMMM"): some languages use another form of the name (genitive)
const MONTH_IN_DATE = /D{1,2}o?(?:\[[^\]]*\]|[^A-Za-z[\]]){1,3}MMMM?/;

const pad = (value, length = 2) => String(Math.abs(value)).padStart(length, "0");

function formatOffset(minutes, separator) {
  return `${ minutes < 0 ? "-" : "+" }${ pad(Math.trunc(Math.abs(minutes) / 60)) }${ separator }${ pad(Math.abs(minutes) % 60) }`;
}

/**
 * Formats a date by tokens. The same tokens as in moment.js: YYYY YY, M MM MMM MMMM, D DD DDD DDDD, d dd ddd dddd E,
 * W WW (ISO week), GGGG GG (ISO week year), Q, H HH h hh k kk, m mm, s ss, S..SSSSSSSSS, A a, Z ZZ, X x.
 * A text in square brackets is not changed: "YYYY-MM-DD[T]HH:mm".
 *
 * @param {Date | number | string} value
 * @param {string} [format] - without a format: "YYYY-MM-DDTHH:mm:ssZ" (ISO 8601 with the offset)
 * @param {Object} [options]
 * @param {string} [options.locale] - the language of the names of the months and of the days (default: the language of the library, see resolveLocale)
 * @param {boolean} [options.utc=false] - the time in UTC instead of the local time
 *
 * @returns {string} - an empty string for an invalid value
 */
export function formatDate(value, format = "YYYY-MM-DDTHH:mm:ssZ", { locale, utc = false } = {}) {
  const DATE = toDate(value);
  if (!DATE) {
    return "";
  }
  const GET = utc
? {
  year: DATE.getUTCFullYear(),
  month: DATE.getUTCMonth(),
  date: DATE.getUTCDate(),
  day: DATE.getUTCDay(),
  hours: DATE.getUTCHours(),
  minutes: DATE.getUTCMinutes(),
  seconds: DATE.getUTCSeconds(),
  ms: DATE.getUTCMilliseconds(),
  offset: 0,
}
: {
  year: DATE.getFullYear(),
  month: DATE.getMonth(),
  date: DATE.getDate(),
  day: DATE.getDay(),
  hours: DATE.getHours(),
  minutes: DATE.getMinutes(),
  seconds: DATE.getSeconds(),
  ms: DATE.getMilliseconds(),
  offset: -DATE.getTimezoneOffset(),
};
  // week, day of the year and quarter always from the shown day
  const SHOWN = utc ? new Date(GET.year, GET.month, GET.date) : DATE;
  const NAMES_LOCAL = getNames(resolveLocale(locale));
  const IS_MONTH_IN_DATE = MONTH_IN_DATE.test(format);
  const MONTHS_LONG = IS_MONTH_IN_DATE ? NAMES_LOCAL.monthsInDate : NAMES_LOCAL.months;
  const MONTHS_SHORT = IS_MONTH_IN_DATE ? NAMES_LOCAL.monthsShortInDate : NAMES_LOCAL.monthsShort;
  const HOURS_12 = GET.hours % 12 || 12;

  return format.replace(FORMAT_TOKENS, (token, escaped) => {
    switch (token) {
      case "YYYY": return pad(GET.year, 4);
      case "YY": return pad(GET.year % 100);
      case "MMMM": return MONTHS_LONG[GET.month];
      case "MMM": return MONTHS_SHORT[GET.month];
      case "MM": return pad(GET.month + 1);
      case "M": return String(GET.month + 1);
      case "DDDD": return pad(getDayOfYear(SHOWN), 3);
      case "DDD": return String(getDayOfYear(SHOWN));
      case "DD": return pad(GET.date);
      case "D": return String(GET.date);
      case "dddd": return NAMES_LOCAL.days[GET.day];
      case "ddd": return NAMES_LOCAL.daysShort[GET.day];
      case "dd": return NAMES_LOCAL.daysShort[GET.day].slice(0, 2);
      case "d": return String(GET.day);
      case "E": return String(GET.day || 7);
      case "GGGG": return pad(getIsoWeekParts(SHOWN).year, 4);
      case "GG": return pad(getIsoWeekParts(SHOWN).year % 100);
      case "WW": return pad(getIsoWeekParts(SHOWN).week);
      case "W": return String(getIsoWeekParts(SHOWN).week);
      case "Q": return String(Math.ceil((GET.month + 1) / 3));
      case "HH": return pad(GET.hours);
      case "H": return String(GET.hours);
      case "hh": return pad(HOURS_12);
      case "h": return String(HOURS_12);
      case "kk": return pad(GET.hours || 24);
      case "k": return String(GET.hours || 24);
      case "mm": return pad(GET.minutes);
      case "m": return String(GET.minutes);
      case "ss": return pad(GET.seconds);
      case "s": return String(GET.seconds);
      case "ZZ": return formatOffset(GET.offset, "");
      case "Z": return utc ? "+00:00" : formatOffset(GET.offset, ":");
      case "A": return GET.hours < 12 ? "AM" : "PM";
      case "a": return GET.hours < 12 ? "am" : "pm";
      case "X": return String(Math.floor(DATE.getTime() / 1000));
      case "x": return String(DATE.getTime());
      default:
        if (escaped !== undefined) {
          return escaped;
        }
        if (token[0] === "S") {
          return pad(GET.ms, 3).padEnd(token.length, "0").slice(0, token.length);
        }
        return token;
    }
  });
}

/*
 * ---------------------------------------------------------------------------------------------------------------------
 * Parsing by a format (not strict, like moment.js: the characters between the tokens are skipped, a missing year, month
 * and day are the current ones as long as no bigger part is given, all other missing parts are the beginning)
 */

const PARSE_TOKENS = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|dd|d|HH|H|hh|h|kk|k|mm|m|ss|s|S{1,9}|ZZ|Z|A|a|X|x|./g;

const ONE_TWO = /\d\d?/;
const WORD = /[0-9]{0,256}['a-z -׿܀-퟿豈-﷏ﷰ-＇０-￯]{1,256}|[؀-ۿ/]{1,256}(\s*?[؀-ۿ]{1,256}){1,2}/i;

const PARSE_REGEXES = {
  YYYY: /\d{1,4}/,
  YY: ONE_TWO,
  MMMM: WORD,
  MMM: WORD,
  MM: ONE_TWO,
  M: ONE_TWO,
  DD: ONE_TWO,
  D: ONE_TWO,
  dddd: WORD,
  ddd: WORD,
  dd: WORD,
  d: /\d/,
  HH: ONE_TWO,
  H: ONE_TWO,
  hh: ONE_TWO,
  h: ONE_TWO,
  kk: ONE_TWO,
  k: ONE_TWO,
  mm: ONE_TWO,
  m: ONE_TWO,
  ss: ONE_TWO,
  s: ONE_TWO,
  ZZ: /Z|[+-]\d\d:?\d\d/i,
  Z: /Z|[+-]\d\d:?\d\d/i,
  A: /[ap]\.?m?\.?/i,
  a: /[ap]\.?m?\.?/i,
  X: /[+-]?\d+(\.\d{1,3})?/,
  x: /[+-]?\d+/,
};

// Milliseconds: S SS SSS read up to 3 digits, a longer token all digits (the part after the third digit is cut off)
function getParseRegex(token) {
  if (token[0] === "S") {
    return token.length <= 3 ? /\d{1,3}/ : /\d+/;
  }
  return PARSE_REGEXES[token];
}

const escapeRegExp = text => text.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");

const normalizeName = text => text.toLocaleLowerCase().replace(/\.$/, "");

function findMonth(word, locale) {
  const WORD_LOCAL = normalizeName(word);
  for (const names of [getNames(resolveLocale(locale)), getNames(DEFAULT_LOCALE)]) {
    for (const list of [names.months, names.monthsShort, names.monthsInDate, names.monthsShortInDate]) {
      const INDEX = list.findIndex(name => normalizeName(name) === WORD_LOCAL);
      if (INDEX !== -1) {
        return INDEX;
      }
    }
  }
  return -1;
}

const parseTwoDigitYear = year => year + (year > 68 ? 1900 : 2000);

/**
 * Reads a date from a text by a format with the tokens of formatDate (YYYY YY MM M MMM MMMM DD D HH H hh h mm m ss s S A Z X x).
 *
 * @param {string} text
 * @param {string} format
 * @param {Object} [options]
 * @param {string} [options.locale] - the language of the names of the months (default: the language of the library, see resolveLocale)
 *
 * @returns {Date | null} - null if nothing could be read or a part does not exist (month 13)
 */
export function parseDateByFormat(text, format, { locale } = {}) {
  if (text instanceof Date) {
    return toDate(text);
  }
  if (text === null || text === undefined || !format) {
    return null;
  }
  let rest = String(text);
  const PARTS = {};
  let offset;
  let timestamp;
  let isPm;
  let isRead = false;

  for (const [token, escaped] of [...format.matchAll(PARSE_TOKENS)].map(match => [match[0], match[1]])) {
    const REGEX = escaped === undefined ? getParseRegex(token) : undefined;
    const MATCH = (REGEX ?? new RegExp(escapeRegExp(escaped ?? token))).exec(rest);
    if (!MATCH) {
      continue;
    }
    rest = rest.slice(MATCH.index + MATCH[0].length);
    if (!REGEX) {
      continue;
    }
    isRead = true;
    const VALUE = MATCH[0];
    const NUMBER = Number(VALUE);
    switch (token) {
      case "YYYY": PARTS.year = VALUE.length === 2 ? parseTwoDigitYear(NUMBER) : NUMBER; break;
      case "YY": PARTS.year = parseTwoDigitYear(NUMBER); break;
      case "MMMM":
      case "MMM": {
        const MONTH = findMonth(VALUE, locale);
        PARTS.month = MONTH === -1 ? NaN : MONTH;
        break;
      }
      case "MM":
      case "M": PARTS.month = NUMBER - 1; break;
      case "DD":
      case "D": PARTS.day = NUMBER; break;
      case "HH":
      case "H":
      case "hh":
      case "h": PARTS.hours = NUMBER; break;
      case "kk":
      case "k": PARTS.hours = NUMBER === 24 ? 0 : NUMBER; break;
      case "mm":
      case "m": PARTS.minutes = NUMBER; break;
      case "ss":
      case "s": PARTS.seconds = NUMBER; break;
      case "A":
      case "a": isPm = VALUE.toLowerCase().startsWith("p"); break;
      case "ZZ":
      case "Z": offset = parseOffset(VALUE.replace(/^([+-]\d\d)(\d\d)$/, "$1:$2")); break;
      case "X": timestamp = NUMBER * 1000; break;
      case "x": timestamp = NUMBER; break;
      default:
        if (token[0] === "S") {
          PARTS.ms = Math.trunc(Number(`0.${ VALUE }`) * 1000);
        }
    }
  }

  if (!isRead) {
    return null;
  }
  if (timestamp !== undefined) {
    return toDate(timestamp);
  }
  if (isPm !== undefined && PARTS.hours !== undefined) {
    if (isPm && PARTS.hours < 12) {
      PARTS.hours += 12;
    } else if (!isPm && PARTS.hours === 12) {
      PARTS.hours = 0;
    }
  }

  const NOW = new Date();
  const CURRENT = [NOW.getFullYear(), NOW.getMonth(), NOW.getDate()];
  const ORDER = ["year", "month", "day", "hours", "minutes", "seconds", "ms"];
  const RESULT = {};
  let index = 0;
  for (; index < 3 && PARTS[ORDER[index]] === undefined; index++) {
    RESULT[ORDER[index]] = CURRENT[index];
  }
  for (; index < 7; index++) {
    RESULT[ORDER[index]] = PARTS[ORDER[index]] === undefined ? (index === 2 ? 1 : 0) : PARTS[ORDER[index]];
  }
  const DATE = createDate(RESULT, offset);
  return DATE && !Number.isNaN(DATE.getTime()) ? DATE : null;
}

/*
 * ---------------------------------------------------------------------------------------------------------------------
 * Arithmetic
 */

const absRound = value => Math.sign(value) * Math.round(Math.abs(value));

/**
 * Adds an amount to a date, returns a new Date. Hours, minutes, seconds and milliseconds are exact times,
 * days and weeks follow the local calendar (12:00 stays 12:00 at the change to summer time),
 * months and years end on the last day of a shorter month (31 January + 1 month = 28 or 29 February).
 *
 * @param {Date | number | string} value
 * @param {number} amount - can be negative
 * @param {string} unit - "ms", "seconds", "minutes", "hours", "days", "weeks", "months", "years" (also in the singular)
 *
 * @returns {Date} - an Invalid Date for an invalid value
 */
export function addToDate(value, amount, unit) {
  const DATE = toDate(value);
  if (!DATE) {
    return new Date(NaN);
  }
  const UNIT = normalizeUnit(unit);
  if (UNIT === "ms") {
    return new Date(DATE.getTime() + amount);
  }
  if (MS[UNIT] && UNIT !== "day" && UNIT !== "week") {
    return new Date(DATE.getTime() + amount * MS[UNIT]);
  }
  if (UNIT === "day" || UNIT === "week") {
    DATE.setDate(DATE.getDate() + absRound(amount * (UNIT === "week" ? 7 : 1)));
    return DATE;
  }
  const MONTHS = absRound(amount * (UNIT === "year" ? 12 : 1));
  const TOTAL = DATE.getFullYear() * 12 + DATE.getMonth() + MONTHS;
  const YEAR = Math.floor(TOTAL / 12);
  const MONTH = TOTAL - YEAR * 12;
  DATE.setFullYear(YEAR, MONTH, Math.min(DATE.getDate(), getDaysInMonth(YEAR, MONTH)));
  return DATE;
}

/**
 * The difference a - b in the unit, the fraction is cut off (like moment.js).
 * Days and weeks are calendar days, a day of 25 hours is one day.
 *
 * @param {Date | number | string} a
 * @param {Date | number | string} b
 * @param {string} [unit="ms"] - "ms", "seconds", "minutes", "hours", "days", "weeks"
 *
 * @returns {number} - NaN for an invalid value
 */
export function diffDates(a, b, unit = "ms") {
  const A = toDate(a);
  const B = toDate(b);
  if (!A || !B) {
    return NaN;
  }
  const UNIT = normalizeUnit(unit);
  if (UNIT === "month" || UNIT === "year") {
    throw new Error(`Unsupported unit: ${ unit }`);
  }
  const DIFF = A.getTime() - B.getTime();
  if (UNIT === "ms") {
    return DIFF;
  }
  const ZONE_DELTA = (A.getTimezoneOffset() - B.getTimezoneOffset()) * MS.minute;
  const VALUE = UNIT === "day" || UNIT === "week" ? (DIFF - ZONE_DELTA) / MS[UNIT] : DIFF / MS[UNIT];
  return Math.trunc(VALUE) + 0;
}

/**
 * The beginning of a unit (local time): "year", "month", "day", "hour", "minute", "second".
 */
export function startOfDate(value, unit) {
  const DATE = toDate(value);
  if (!DATE) {
    return new Date(NaN);
  }
  const UNIT = normalizeUnit(unit);
  switch (UNIT) {
    case "year": return new Date(new Date(DATE.getFullYear(), 0, 1).setFullYear(DATE.getFullYear()));
    case "month": return new Date(new Date(DATE.getFullYear(), DATE.getMonth(), 1).setFullYear(DATE.getFullYear()));
    case "day": DATE.setHours(0, 0, 0, 0); return DATE;
    case "hour": DATE.setMinutes(0, 0, 0); return DATE;
    case "minute": DATE.setSeconds(0, 0); return DATE;
    case "second": DATE.setMilliseconds(0); return DATE;
    default: throw new Error(`Unsupported unit: ${ unit }`);
  }
}

/**
 * The last millisecond of a unit (local time), see startOfDate.
 */
export function endOfDate(value, unit) {
  const START = startOfDate(value, unit);
  return addToDate(addToDate(START, 1, unit), -1, "ms");
}

/**
 * Sets the time of a day (local time), a part that is not given stays as it is.
 */
export function setTimeOfDate(value, { hours, minutes, seconds, ms } = {}) {
  const DATE = toDate(value);
  if (!DATE) {
    return new Date(NaN);
  }
  DATE.setHours(hours ?? DATE.getHours(), minutes ?? DATE.getMinutes(), seconds ?? DATE.getSeconds(), ms ?? DATE.getMilliseconds());
  return DATE;
}

export { isLeapYear };
