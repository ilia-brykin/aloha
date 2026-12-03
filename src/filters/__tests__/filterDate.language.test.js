import {
  afterEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  setLanguage,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import filterDate from "../filterDate";

describe("filterDate: language", () => {
  afterEach(() => {
    setLanguage("de");
  });

  it.each([
    ["de", "Donnerstag, 03. Dezember 2026, 10:05"],
    ["en", "Thursday, 03. December 2026, 10:05"],
    ["fr", "jeudi, 03. décembre 2026, 10:05"],
    ["ru", "четверг, 03. декабря 2026, 10:05"],
  ])("%s: follows the language of the library", (language, expected) => {
    setLanguage(language);
    expect(filterDate("2026-12-03T10:05:00", { format: "fullDate" })).toBe(expected);
  });

  it("the option locale wins over the language of the library", () => {
    setLanguage("ru");
    expect(filterDate("2026-12-03T10:05:00", { format: "dddd", locale: "es" })).toBe("jueves");
  });

  it("an empty locale falls back to the language of the library", () => {
    setLanguage("es");
    expect(filterDate("2026-12-03T10:05:00", { format: "dddd", locale: "" })).toBe("jueves");
  });
});
