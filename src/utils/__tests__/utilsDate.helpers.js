import {
  afterEach,
  beforeEach,
} from "vitest";

import ATranslationAPI from "../../ATranslation/compositionAPI/ATranslationAPI";

export const LANGUAGES = ["ar", "de", "en", "es", "fr", "hr", "it", "nl", "pl", "ru", "uk"];

/**
 * Runs the tests of the describe block in a time zone (and puts the old zone back).
 */
export function useTimeZone(zone) {
  let old;
  beforeEach(() => {
    old = process.env.TZ;
    process.env.TZ = zone;
  });
  afterEach(() => {
    if (old === undefined) {
      delete process.env.TZ;
    } else {
      process.env.TZ = old;
    }
  });
}

/**
 * Sets the language of the library (the global fallback of the dates) for the tests of the describe block
 * and puts the old language back.
 */
export function useLanguage(languageNew) {
  const { language, setLanguage } = ATranslationAPI();
  let old;
  beforeEach(() => {
    old = language.value;
    setLanguage(languageNew);
  });
  afterEach(() => {
    setLanguage(old);
  });
}
