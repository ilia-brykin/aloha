import {
  createSSRApp,
  h,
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
import * as Aloha from "../../index";

import {
  setI18n,
  setLanguage,
  toggleTranslate,
  updateTranslation,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import {
  renderToString,
} from "vue/server-renderer";

const components = [
  "AInput",
  "AInputCurrency",
  "AInputNumber",
  "AInputNumberRange",
  "AInputFile",
  "AInputOtp",
  "AInputTags",
  "ATextarea",
  "ASelect",
  "ASelectIcon",
  "ASelectStyle",
  "ACheckbox",
  "ARadio",
  "AOneCheckbox",
  "ASwitch",
  "ARate",
  "ASlider",
  "ADatepicker",
  "ADatepickerRange",
  "ADateInput",
  "ACombobox",
  "AColorPicker",
  "AMultiselectOrdered",
  "AJson",
  "AJsonEditor",
  "AFieldset",
  "AGroup",
  "AValidatedJson",
];
const wrappers = [];
const create = (name, props = {}) => {
  const wrapper = mount(Aloha[name], {
    props: {
      id: "translation_field",
      label: "Field",
      labelPosition: "top",
      helpText: "_MISSING_",
      labelDescription: "_EMPTY_",
      ...(name === "AValidatedJson" ? { mode: "single", required: true } : {}),
      ...(name === "ASelectStyle" ? { data: [] } : {}),
      ...props,
    },
  });
  wrappers.push(wrapper);
  return wrapper;
};

beforeEach(() => {
  setI18n({ en: { _PRESENT_: "Available explanation", _EMPTY_: "" }, de: {} });
  setLanguage("en");
  toggleTranslate(true);
  updateTranslation();
});

afterEach(() => {
  wrappers.splice(0).forEach(wrapper => wrapper.unmount());
  setI18n({});
  updateTranslation();
});

describe.each(components)("%s optional explanations", name => {
  it("hides only the requested explanations and removes their ARIA references", async() => {
    const wrapper = create(name);
    await nextTick();
    expect(wrapper.find(".a_form_element__help_text").exists()).toBe(true);
    await wrapper.setProps({ hideHelpTextWithoutTranslation: true, hideLabelDescriptionWithoutTranslation: true });
    expect(wrapper.find(".a_form_element__help_text").exists()).toBe(false);
    expect(wrapper.find(".a_form_element__label_description").exists()).toBe(false);
    expect(wrapper.find("*").exists()).toBe(true);
    for (const element of wrapper.findAll("[aria-describedby]")) {
      expect(element.attributes("aria-describedby")).not.toMatch(/help_text|label_description/);
    }
    await wrapper.setProps({ helpText: "_PRESENT_", labelDescription: "_PRESENT_" });
    expect(wrapper.find(".a_form_element__help_text").text()).toBe("Available explanation");
    setLanguage("de");
    await nextTick();
    expect(wrapper.find(".a_form_element__help_text").exists()).toBe(false);
    await wrapper.setProps({ helpText: "Literal help" });
    expect(wrapper.find(".a_form_element__help_text").text()).toBe("Literal help");
  });
});

it("controls help and label descriptions independently without hiding the field or errors", async() => {
  const wrapper = create("AInput", {
    labelDescription: "_MISSING_",
    hideHelpTextWithoutTranslation: true,
    errors: ["Required"],
    modelValue: "",
  });
  expect(wrapper.find(".a_form_element__help_text").exists()).toBe(false);
  expect(wrapper.find(".a_form_element__label_description").exists()).toBe(true);
  expect(wrapper.get("input").attributes("aria-describedby")).toContain("label_description");
  expect(wrapper.get("input").attributes("aria-describedby")).toContain("errors");
  expect(wrapper.text()).toContain("Required");
  await wrapper.setProps({ hideHelpTextWithoutTranslation: false, hideLabelDescriptionWithoutTranslation: true });
  expect(wrapper.find(".a_form_element__help_text").exists()).toBe(true);
  expect(wrapper.get("input").attributes("aria-describedby")).not.toContain("label_description");
});

it("forwards the help flag into readonly fields and keeps the value description", () => {
  const wrapper = create("AInput", { readonly: true, modelValue: "Value", hideHelpTextWithoutTranslation: true });
  expect(wrapper.find(".a_form_element__help_text").exists()).toBe(false);
  expect(wrapper.get("[role='group']").attributes("aria-describedby")).toBe("translation_field_value");
  expect(wrapper.text()).toContain("Value");
});

it("renders the field on the server without references to hidden explanations", async() => {
  const html = await renderToString(createSSRApp({
    render: () => h(Aloha.AInput, {
      id: "ssr_field",
      label: "Field",
      labelPosition: "top",
      helpText: "_MISSING_",
      labelDescription: "_EMPTY_",
      hideHelpTextWithoutTranslation: true,
      hideLabelDescriptionWithoutTranslation: true,
    }),
  }));
  expect(html).toContain("<input");
  expect(html).not.toContain("aria-describedby");
  expect(html).not.toContain("ssr_field_help_text");
  expect(html).not.toContain("ssr_field_label_description");
});
