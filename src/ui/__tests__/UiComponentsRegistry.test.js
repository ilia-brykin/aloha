import {
  describe,
  expect,
  it,
} from "vitest";

import AFieldset from "../AFieldset/AFieldset";
import AGroup from "../AGroup/AGroup";
import AInput from "../AInput/AInput";

import AUiComponents from "../AUiComponents";
import AUiContainerComponents from "../AUiContainerComponents";
import {
  AFormPluginOptions,
} from "../../plugins/AFormPlugin";

describe("the registries of the form components", () => {
  it("AUiComponents: the spread has the components", () => {
    const COMPONENTS = { ...AUiComponents };
    expect(COMPONENTS.text).toBe(AInput);
    expect(COMPONENTS.password).toBe(AInput);
    expect(Object.keys(COMPONENTS).length).toBeGreaterThan(30);
    expect(Object.values(COMPONENTS).every(Boolean)).toBe(true);
  });

  it("AUiContainerComponents: fieldset and group", () => {
    const COMPONENTS = { ...AUiContainerComponents };
    expect(COMPONENTS.fieldset).toBe(AFieldset);
    expect(COMPONENTS.group).toBe(AGroup);
  });

  it("the plugin options of AFormPlugin are an object, so a container can be added", () => {
    expect(typeof AFormPluginOptions).toBe("object");
  });
});
