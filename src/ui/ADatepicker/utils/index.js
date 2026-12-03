import {
  formatDate as formatDateByTokens,
  parseDateByFormat,
} from "../../../utils/utilsDate";

export function isPlainObject(obj) {
  return Object.prototype.toString.call(obj) === "[object Object]";
}

export function isDateObject(value) {
  return value instanceof Date;
}

export function isValidDate(date) {
  if (date === null || date === undefined) {
    return false;
  }
  return !isNaN(new Date(date).getTime());
}

export function isValidRangeDate(date) {
  return (
    Array.isArray(date) &&
    date.length === 2 &&
    isValidDate(date[0]) &&
    isValidDate(date[1]) &&
    (new Date(date[1]).getTime() >= new Date(date[0]).getTime())
  );
}

export function parseTime(time) {
  const VALUES = (time || "").split(":");
  if (VALUES.length >= 2) {
    const hours = parseInt(VALUES[0], 10);
    const minutes = parseInt(VALUES[1], 10);
    return {
      hours,
      minutes,
    };
  }
  return null;
}

export function formatTime(time, type = "24", a = "a") {
  let hours = time.hours;
  hours = (type === "24") ? hours : (hours % 12 || 12);
  hours = hours < 10 ? "0" + hours : hours;
  const minutes = time.minutes < 10 ? "0" + time.minutes : time.minutes;
  let result = hours + ":" + minutes;
  if (type === "12") {
    let suffix = time.hours >= 12 ? "pm" : "am";
    if (a === "A") {
      suffix = suffix.toUpperCase();
    }
    result = `${ result } ${ suffix }`;
  }
  return result;
}

export function formatDate(date, format, locale) {
  if (!date) {
    return "";
  }
  try {
    return formatDateByTokens(date, format, { locale });
  } catch(e) {
    return "";
  }
}

/**
 * Reads a text by formatSave and writes it by format. The locale is the language of the names of the months (English names are always read).
 */
export function parseDate(value, format, formatSave, locale) {
  try {
    const DATE = parseDateByFormat(value, formatSave, { locale });
    return DATE ? formatDateByTokens(DATE, format, { locale }) : null;
  } catch(e) {
    return null;
  }
}
