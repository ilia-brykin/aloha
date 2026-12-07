import {
  reactive,
} from "vue";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import StartSearchAPI from "../compositionAPI/StartSearchAPI";

describe("AFilters StartSearchAPI", () => {
  it("applies the unapplied model and emits startSearch with the model", () => {
    const props = reactive({
      appliedModel: {},
      unappliedModel: { text: "aloha" },
    });
    const emit = vi.fn();
    const { startSearch } = StartSearchAPI(props, { emit }, {});

    startSearch();

    expect(emit).toHaveBeenNthCalledWith(1, "update:appliedModel", { text: "aloha" });
    expect(emit).toHaveBeenNthCalledWith(2, "startSearch", { model: { text: "aloha" } });
  });
});
