import {
  afterEach,
  beforeEach,
} from "vitest";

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
