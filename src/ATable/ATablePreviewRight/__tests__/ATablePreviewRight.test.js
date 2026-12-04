import {
  ref,
} from "vue";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import ATablePreviewRight from "../ATablePreviewRight";

const GLOBAL = {
  provide: {
    tableId: ref("table"),
  },
};

describe("ATablePreviewRight", () => {
  it("without the slot `preview` shows nothing for the user and warns the developer in the console", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const wrapper = mount(ATablePreviewRight, {
      props: {
        rows: [{ id: 1 }],
        rowIndex: 0,
      },
      global: GLOBAL,
    });

    expect(wrapper.text()).not.toContain("HAS_NOT_SLOT");
    const CALLS = warn.mock.calls.filter(call => String(call[0]).includes("slot `preview`"));
    expect(CALLS).toHaveLength(1);
    warn.mockRestore();
  });

  it("renders the slot `preview` with the row", () => {
    const wrapper = mount(ATablePreviewRight, {
      props: {
        rows: [{ id: 1, name: "Aloha" }],
        rowIndex: 0,
      },
      global: GLOBAL,
      slots: {
        preview: ({ row }) => `row: ${ row.name }`,
      },
    });

    expect(wrapper.text()).toContain("row: Aloha");
  });
});
