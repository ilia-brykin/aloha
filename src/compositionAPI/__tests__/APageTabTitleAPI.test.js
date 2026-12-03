import {
  defineComponent,
  h,
  nextTick,
  ref,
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

import APageTabTitleAPI, {
  setBaseTitle,
} from "../APageTabTitleAPI";
import ATranslationAPI from "../../ATranslation/compositionAPI/ATranslationAPI";

const { setI18n, setLanguage, updateTranslation } = ATranslationAPI();

const wrappers = [];
const mountTitle = props => {
  const wrapper = mount(defineComponent({
    name: "APageTabTitleHost",
    props: { title: { type: String, default: undefined }, extra: { type: Object, default: undefined } },
    setup(propsLocal) {
      APageTabTitleAPI(propsLocal);
      return () => h("div");
    },
  }), { props, attachTo: document.body });
  wrappers.push(wrapper);
  return wrapper;
};

const setTranslations = async() => {
  setI18n({
    de: { _BASE_: "Meine App", _PAGE_: "Seite", _HELLO_: "Hallo {{ name }}" },
    en: { _BASE_: "My app", _PAGE_: "Page", _HELLO_: "Hello {{ name }}" },
  });
  setLanguage("de");
  updateTranslation();
  await nextTick();
};

describe("APageTabTitleAPI", () => {
  beforeEach(async() => {
    document.title = "";
    setBaseTitle("");
    await setTranslations();
  });

  afterEach(async() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    setBaseTitle("");
    setI18n({});
    setLanguage("de");
    updateTranslation();
    await nextTick();
  });

  it("sets the title of the tab", () => {
    mountTitle({ title: "Start" });
    expect(document.title).toBe("Start");
  });

  it("adds the base title after the title", () => {
    setBaseTitle("Aloha");
    mountTitle({ title: "Start" });
    expect(document.title).toBe("Start - Aloha");
  });

  it("only the base title when there is no title", () => {
    setBaseTitle("Aloha");
    mountTitle({});
    expect(document.title).toBe("Aloha");
  });

  it("an empty title when there is neither title nor base title", () => {
    document.title = "old";
    mountTitle({});
    expect(document.title).toBe("");
  });

  it("translates the title and the base title", () => {
    setBaseTitle("_BASE_");
    mountTitle({ title: "_PAGE_" });
    expect(document.title).toBe("Seite - Meine App");
  });

  it("replaces the placeholders with extra", () => {
    mountTitle({ title: "_HELLO_", extra: { name: "Anna" } });
    expect(document.title).toBe("Hallo Anna");
  });

  it("a placeholder without a translation stays as it is", () => {
    mountTitle({ title: "_UNKNOWN_" });
    expect(document.title).toBe("_UNKNOWN_");
  });

  it("a text that is not a placeholder is not translated", () => {
    mountTitle({ title: "_PAGE_ x" });
    expect(document.title).toBe("_PAGE_ x");
  });

  it("follows the language", async() => {
    setBaseTitle("_BASE_");
    mountTitle({ title: "_PAGE_" });
    setLanguage("en");
    await nextTick();
    await nextTick();
    expect(document.title).toBe("Page - My app");
  });

  it("follows the title prop", async() => {
    const wrapper = mountTitle({ title: "One" });
    expect(document.title).toBe("One");
    await wrapper.setProps({ title: "Two" });
    expect(document.title).toBe("Two");
  });

  it("setBaseTitle without an argument clears the base title", () => {
    setBaseTitle("Aloha");
    setBaseTitle();
    mountTitle({ title: "Start" });
    expect(document.title).toBe("Start");
  });

  it("the base title is shared between the components", () => {
    setBaseTitle("Aloha");
    const BASE = ref(undefined);
    mountTitle({ title: "A" });
    expect(document.title).toBe("A - Aloha");
    expect(BASE.value).toBeUndefined();
  });
});
