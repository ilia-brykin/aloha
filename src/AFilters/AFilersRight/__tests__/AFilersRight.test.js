import {
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import AFilersRight from "../AFilersRight";

describe("AFilersRight", () => {
  it("does not reload the page by Enter in a form with one text input (implicit submission)", () => {
    const wrapper = mount(AFilersRight, {
      props: {
        appliedModel: {},
        filters: [],
        filtersKeyById: {},
        id: "filters",
        onUpdateModelFilters: () => {},
        updateDataKeyByIdFromFilter: () => {},
      },
    });

    const submit = new Event("submit", { bubbles: true, cancelable: true });
    wrapper.get("form").element.dispatchEvent(submit);

    expect(submit.defaultPrevented).toBe(true);
  });
});
