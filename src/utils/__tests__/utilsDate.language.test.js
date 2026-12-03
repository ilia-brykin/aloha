import {
  describe,
  expect,
  it,
} from "vitest";

import ATranslationAPI from "../../ATranslation/compositionAPI/ATranslationAPI";

import {
  LANGUAGES,
  useLanguage,
} from "./utilsDate.helpers";
import {
  formatDate,
  parseDateByFormat,
  resolveLocale,
} from "../utilsDate";

const { setLanguage } = ATranslationAPI();

const MONTH = {
  ar: "ديسمبر",
  de: "Dezember",
  en: "December",
  es: "diciembre",
  fr: "décembre",
  hr: "prosinac",
  it: "dicembre",
  nl: "december",
  pl: "grudzień",
  ru: "декабрь",
  uk: "грудень",
};

describe("utilsDate: the language of the library as fallback", () => {
  useLanguage("de");

  it("resolveLocale: the given language wins", () => {
    expect(resolveLocale("fr")).toBe("fr");
    expect(resolveLocale("ru")).toBe("ru");
  });

  it("resolveLocale: without a language the language of the library", () => {
    expect(resolveLocale()).toBe("de");
    expect(resolveLocale("")).toBe("de");
    expect(resolveLocale(undefined)).toBe("de");
  });

  it("resolveLocale: without any language English", () => {
    setLanguage("");
    expect(resolveLocale()).toBe("en");
  });

  it.each(LANGUAGES)("%s: formatDate without locale follows the language of the library", language => {
    setLanguage(language);
    expect(formatDate("2026-12-03", "MMMM")).toBe(MONTH[language]);
  });

  it.each(LANGUAGES)("%s: parseDateByFormat without locale follows the language of the library", language => {
    setLanguage(language);
    const DATE = parseDateByFormat(`3 ${ MONTH[language] } 2026`, "D MMMM YYYY");
    expect(formatDate(DATE, "YYYY-MM-DD")).toBe("2026-12-03");
  });

  it("formatDate: the language changes when the language of the library changes", () => {
    expect(formatDate("2026-12-03", "dddd")).toBe("Donnerstag");
    setLanguage("fr");
    expect(formatDate("2026-12-03", "dddd")).toBe("jeudi");
    setLanguage("ru");
    expect(formatDate("2026-12-03", "dddd, D MMMM")).toBe("четверг, 3 декабря");
  });

  it("formatDate: the given locale wins over the language of the library", () => {
    setLanguage("ru");
    expect(formatDate("2026-12-03", "dddd", { locale: "es" })).toBe("jueves");
    expect(formatDate("2026-12-03", "dddd", { locale: "en" })).toBe("Thursday");
  });

  it("parseDateByFormat: the given locale wins over the language of the library", () => {
    setLanguage("ru");
    expect(formatDate(parseDateByFormat("3 diciembre 2026", "D MMMM YYYY", { locale: "es" }), "YYYY-MM-DD")).toBe("2026-12-03");
  });

  it("without any language the names are English", () => {
    setLanguage("");
    expect(formatDate("2026-12-03", "dddd MMMM")).toBe("Thursday December");
  });

  it("an invalid language of the library falls back to English", () => {
    setLanguage("xx-invalid-locale-zz");
    expect(formatDate("2026-12-03", "dddd MMMM")).toBe("Thursday December");
  });

  it("numbers do not depend on the language", () => {
    setLanguage("ar");
    expect(formatDate("2026-12-03T10:05:09", "YYYY-MM-DD HH:mm:ss")).toBe("2026-12-03 10:05:09");
  });
});
