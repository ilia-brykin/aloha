import {
  formatDate,
  toDate,
} from "../utils/utilsDate";
import {
  isFunction,
  isNil,
} from "lodash-es";

// TODO: Hier können wir die andere Formate für andere Sprachen definieren.
const DATE_FORMAT = {
  date: () => "DD.MM.YYYY",
  datetime: () => "DD.MM.YYYY HH:mm",
  fullDate: () => "dddd, DD. MMMM YYYY, HH:mm",
  time: () => "HH:mm",
  timeWithSeconds: () => "HH:mm:ss",
};

/**
 * Converts a value to a given date format. An invalid value is returned unchanged, an empty value gives an empty string.
 *
 * @param {Date|number|string} value - A Date, a timestamp or an ISO 8601 string (a string without an offset is the local time)
 * @param {Object} [options] - Optional parameters
 * @param {string} [options.format="date"] - "date", "datetime", "fullDate", "time", "timeWithSeconds" or a format with the tokens YYYY, MM, DD, HH, mm, ss, dddd, MMMM and so on, e.g. "DD.MM.YYYY". A text in square brackets stays as it is: "YYYY-MM-DD[T]HH:mm"
 * @param {string} [options.locale] - The language of the names of the months and of the days (default: the current language of the library)
 *
 * @returns {string} - The converted value in the specified format.
 */
export default function(value, { format = "date", locale } = {}) {
  if (isNil(value) || value === "") {
    return "";
  }
  const DATE = toDate(value);
  if (!DATE) {
    return value;
  }
  if (isFunction(DATE_FORMAT[format])) {
    format = DATE_FORMAT[format]();
  }
  return formatDate(DATE, format, { locale });
}
