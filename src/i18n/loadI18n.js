import {
  updateI18nForLanguage,
  updateTranslation,
} from "../ATranslation/compositionAPI/ATranslationAPI";

import languageLoaders from "./languageLoaders";
import {
  isFunction,
  isString,
  uniq,
} from "lodash-es";

/*
 * A dictionary of the app: an object or a function that returns a promise of an object
 * or of a module with default export (for example `() => import("./i18n/de.json")`).
 */
async function _getOwnDictionary(dictionary) {
  const RESULT = isFunction(dictionary) ? await dictionary() : dictionary;
  return RESULT?.default || RESULT || {};
}

/**
 * Loads the dictionaries of the library for the given languages (lazy, one chunk per language),
 * adds them to the translations and updates all `ATranslation`.
 * Languages that the library does not have are skipped. Their dictionary can still be added with `i18n`.
 *
 * @param {string | string[]} languages - for example `"de"` or `["de", "en"]`
 * @param {Object} [options]
 * @param {Object} [options.i18n] - own dictionaries by language, they overwrite the keys of the library:
 *   `{ de: { _MY_KEY_: "Hallo" }, en: () => import("./i18n/en.json") }`
 * @returns {Promise<string[]>} processed languages
 */
export async function loadI18n(languages, { i18n = {} } = {}) {
  const LANGUAGES = uniq([languages].flat().filter(isString));

  await Promise.all(LANGUAGES.map(async language => {
    const LIBRARY = Object.hasOwn(languageLoaders, language) ?
      await languageLoaders[language]() :
      undefined;
    const OWN = Object.hasOwn(i18n, language) ?
      await _getOwnDictionary(i18n[language]) :
      undefined;

    // The library goes first, so the own keys win. Both in one call: never a half-filled language.
    updateI18nForLanguage({
      language,
      i18n: {
        ...LIBRARY?.default,
        ...OWN,
      },
    });
  }));

  updateTranslation();
  return LANGUAGES;
}

export default loadI18n;
