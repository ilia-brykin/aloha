import {
  describe,
  expect,
  it,
} from "vitest";

const FILES = import.meta.glob("../i18n/*.json", { eager: true, import: "default" });
const LANGUAGES = Object.keys(FILES).map(path => path.match(/(\w+)\.json$/)[1]);

describe("ATable i18n", () => {
  const KEYS_DE = Object.keys(FILES["../i18n/de.json"]).sort();

  it.each(LANGUAGES)("%s has the same keys as de and no empty texts", language => {
    const I18N = FILES[`../i18n/${ language }.json`];

    expect(Object.keys(I18N).sort()).toEqual(KEYS_DE);
    expect(Object.entries(I18N).filter(([, text]) => !text)).toEqual([]);
  });

  it("has all languages of the library", () => {
    expect(LANGUAGES.length).toBe(11);
  });
});
