import {
  describe,
  expect,
  it,
} from "vitest";

import LabelAPI from "../compositionAPI/LabelAPI";

describe("ATableHeaderThActionItem LabelAPI", () => {
  it("highlights the search only in the text of an HTML label, not in its tags and attributes", () => {
    const { labelLocal } = LabelAPI({
      column: { label: `<b class="bold">Bold</b> label` },
      searchColumnModel: "b",
    });

    expect(labelLocal.value).toBe(`<b class="bold"><mark class="a_search_highlight">B</mark>old</b> la<mark class="a_search_highlight">b</mark>el`);
  });

  it("returns the label without a search", () => {
    const { labelLocal } = LabelAPI({
      column: { label: "Name" },
      searchColumnModel: "",
    });

    expect(labelLocal.value).toBe("Name");
  });
});
