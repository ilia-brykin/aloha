import {
  nextTick,
} from "vue";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import ATranslation from "../../ATranslation/ATranslation";

import {
  i18n,
  setI18n,
  setLanguage,
  toggleTranslate,
  updateTranslation,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import allLanguages, {
  de,
  en,
} from "../allLanguages";
import languageLoaders from "../languageLoaders";
import {
  getOutdatedFiles,
} from "../../../scripts/build-i18n.mjs";
import {
  loadI18n,
} from "../loadI18n";

describe("translation bundles", () => {
  it("are generated from the current dictionaries of the components", () => {
    expect(getOutdatedFiles()).toEqual([]);
  });

  it("have a loader and a dictionary for every language", async() => {
    expect(Object.keys(languageLoaders)).toEqual(Object.keys(allLanguages));
    await Promise.all(Object.entries(languageLoaders).map(async([language, loader]) => {
      expect((await loader()).default).toEqual(allLanguages[language]);
    }));
  });

  it("contain the keys of the components", () => {
    expect(de._A_ALERT_CLOSE_).toBe("Schließen");
    expect(en._A_ALERT_CLOSE_).toBeTruthy();
  });
});

describe("loadI18n", () => {
  beforeEach(async() => {
    setI18n({});
    setLanguage("de");
    toggleTranslate(true);
    updateTranslation();
    await nextTick();
  });

  afterEach(() => {
    setI18n({});
    updateTranslation();
  });

  it("adds the dictionary of the library for one language only", async() => {
    expect(await loadI18n("en")).toEqual(["en"]);
    expect(i18n.en).toEqual(en);
    expect(i18n.de).toBeUndefined();
  });

  it("loads several languages and ignores duplicates", async() => {
    expect(await loadI18n(["de", "en", "de"])).toEqual(["de", "en"]);
    expect(i18n.de).toEqual(de);
    expect(i18n.en).toEqual(en);
  });

  it("skips languages that the library does not have", async() => {
    expect(await loadI18n("xx")).toEqual(["xx"]);
    expect(i18n.xx).toEqual({});
  });

  it("lets own dictionaries overwrite the keys of the library", async() => {
    await loadI18n("de", {
      i18n: {
        de: {
          _A_ALERT_CLOSE_: "Zu",
          _MY_KEY_: "Mein Text",
        },
      },
    });
    expect(i18n.de._A_ALERT_CLOSE_).toBe("Zu");
    expect(i18n.de._MY_KEY_).toBe("Mein Text");
    expect(i18n.de._A_MODAL_CLOSE_ ?? de._A_MODAL_CLOSE_).toBe(de._A_MODAL_CLOSE_);
  });

  it("accepts own dictionaries as lazy modules and for languages without a library dictionary", async() => {
    await loadI18n(["de", "xx"], {
      i18n: {
        de: () => Promise.resolve({ default: { _MY_KEY_: "Lazy" } }),
        xx: { _MY_KEY_: "Own language" },
      },
    });
    expect(i18n.de._MY_KEY_).toBe("Lazy");
    expect(i18n.xx).toEqual({ _MY_KEY_: "Own language" });
  });

  it("keeps the keys that were added before", async() => {
    setI18n({ de: { _BEFORE_: "Vorher" } });
    await loadI18n("de");
    expect(i18n.de._BEFORE_).toBe("Vorher");
    expect(i18n.de._A_ALERT_CLOSE_).toBe("Schließen");
  });

  it("updates ATranslation that is already mounted", async() => {
    const wrapper = mount(ATranslation, { props: { text: "_A_ALERT_CLOSE_" } });
    expect(wrapper.text()).toBe("_A_ALERT_CLOSE_");

    await loadI18n("de");
    await nextTick();
    expect(wrapper.text()).toBe("Schließen");

    wrapper.unmount();
  });
});
