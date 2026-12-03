import ATranslationAPI from "../ATranslation/compositionAPI/ATranslationAPI";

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
 * Converts a value to a given date format.
 *
 * @param {*} value - The value to convert
 * @param {Object} [options] - Optional parameters
 * @param {string} [options.format="date"] - The format to convert the value to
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
  const { language } = ATranslationAPI();

  return formatDate(DATE, format, { locale: locale || language.value || undefined });
}
