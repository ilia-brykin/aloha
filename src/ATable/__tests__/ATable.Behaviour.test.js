import {
  nextTick,
} from "vue";
import {
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
} from "vitest";
import {
  flushPromises,
  mount,
} from "@vue/test-utils";

import ATable from "../ATable";

const COLUMNS = [
  { id: "a", label: "Alpha", keyLabel: "a" },
  { id: "b", label: "Beta", keyLabel: "b" },
];
const getData = (ids = [1, 2, 3]) => ids.map(id => ({ id, a: `a${ id }`, b: `b${ id }` }));

let wrapper;

const wait = async(ms = 10) => {
  await new Promise(resolve => setTimeout(resolve, ms));
  await flushPromises();
  await nextTick();
};

const mountTable = async({ props = {}, slots = {} } = {}) => {
  wrapper = mount(ATable, {
    attachTo: document.body,
    props: {
      id: "t",
      label: "Table",
      columns: COLUMNS,
      data: getData(),
      ...props,
    },
    slots: {
      preview: ({ row }) => `PREVIEW ${ row.a }`,
      ...slots,
    },
  });
  await wait();
  return wrapper;
};

const getRows = () => wrapper.findAll(".a_table__body__row");
const keydown = (element, keyCode) => element.dispatchEvent(new KeyboardEvent("keydown", { keyCode, bubbles: true }));

beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = "";
});

describe("ATable preview right", () => {
  it("closes when the data changes without keyId", async() => {
    await mountTable({ props: { preview: "right" } });
    await getRows()[1].trigger("click");
    await wait();
    expect(document.querySelector(".a_table__preview_right")?.textContent).toContain("PREVIEW a2");

    await wrapper.setProps({ data: getData([4, 5, 6]) });
    await wait();

    expect(document.querySelector(".a_table__preview_right")).toBeNull();
  });

  it("stays open with keyId while the row at its place is the same, closes when it is another row", async() => {
    await mountTable({ props: { preview: "right", keyId: "id" } });
    await getRows()[1].trigger("click");
    await wait();

    await wrapper.setProps({ data: [{ id: 1, a: "a1 new" }, { id: 2, a: "a2 new" }] });
    await wait();
    expect(document.querySelector(".a_table__preview_right")?.textContent).toContain("PREVIEW a2 new");

    await wrapper.setProps({ data: [{ id: 1, a: "a1" }, { id: 9, a: "a9" }] });
    await wait();
    expect(document.querySelector(".a_table__preview_right")).toBeNull();
  });

  it("closes with Escape", async() => {
    await mountTable({ props: { preview: "right" } });
    await getRows()[0].trigger("click");
    await wait();

    keydown(document.querySelector(".a_table__preview_right"), 27);
    await wait();

    expect(document.querySelector(".a_table__preview_right")).toBeNull();
  });
});

describe("ATable preview down", () => {
  it("updates aria-label and aria-expanded of the row", async() => {
    await mountTable({ props: { preview: "down", keyId: "id" } });
    const row = () => getRows()[0];
    expect(row().attributes("aria-label")).toBe("_A_TABLE_ROW_PREVIEW_OPEN_");
    expect(row().attributes("aria-expanded")).toBe("false");

    await row().trigger("click");
    await wait();

    expect(row().attributes("aria-label")).toBe("_A_TABLE_ROW_PREVIEW_CLOSE_");
    expect(row().attributes("aria-expanded")).toBe("true");
  });

  it("closes with Escape and gives the focus back to the row", async() => {
    await mountTable({ props: { preview: "down", keyId: "id" } });
    await getRows()[0].trigger("click");
    await wait();
    const preview = document.querySelector(".a_table__preview_down");
    expect(preview).not.toBeNull();

    keydown(preview, 27);
    await wait();

    expect(document.querySelector(".a_table__preview_down")).toBeNull();
    expect(document.activeElement).toBe(getRows()[0].element);
  });
});

describe("ATable tree", () => {
  const TREE_DATA = [
    { id: 1, a: "Parent", children: [{ id: 11, a: "Child 1" }, { id: 12, a: "Child 2" }] },
    { id: 2, a: "Leaf 2" },
    { id: 3, a: "Leaf 3" },
  ];

  it("has no preview and no checkbox for child rows, counts only top-level rows as selectable", async() => {
    await mountTable({
      props: {
        data: TREE_DATA,
        isTree: true,
        keyId: "id",
        preview: "right",
        multipleActions: [{ type: "button", text: "Do", callback: () => {} }],
      },
    });
    await getRows()[0].trigger("click"); // opens the children
    await wait();
    document.getElementById("t_btn_multiple").click();
    await wait();
    [...document.querySelectorAll(".a_dropdown__menu button")].find(el => el.textContent.includes("Do")).click();
    await wait();

    const ROWS = getRows().map(row => ({
      level: row.attributes("aria-level"),
      label: row.attributes("aria-label"),
      checkboxes: row.findAll("input[type=checkbox]").length,
    }));
    expect(ROWS).toEqual([
      { level: "1", label: undefined, checkboxes: 1 },
      { level: "2", label: undefined, checkboxes: 0 },
      { level: "2", label: undefined, checkboxes: 0 },
      { level: "1", label: "_A_TABLE_ROW_PREVIEW_OPEN_", checkboxes: 1 },
      { level: "1", label: "_A_TABLE_ROW_PREVIEW_OPEN_", checkboxes: 1 },
    ]);
    expect(wrapper.findComponent({ name: "ATableTopPanel" }).props("countAllRowsSelectable")).toBe(3);

    await getRows()[1].trigger("click");
    await wait();
    expect(document.querySelector(".a_table__preview_right")).toBeNull();
  });
});

describe("ATable multiple actions focus", () => {
  it("moves the focus to the panel on start and back to the button on cancel", async() => {
    await mountTable({
      props: {
        multipleActions: [{ type: "button", text: "Do", callback: () => {} }],
      },
    });
    document.getElementById("t_btn_multiple").click();
    await wait();
    [...document.querySelectorAll(".a_dropdown__menu button")].find(el => el.textContent.includes("Do")).click();
    await wait(30);
    expect(document.activeElement?.id).toBe("t_multiple_panel");

    const CANCEL = [...document.querySelectorAll(".a_table__multiple_panel__actions button")].at(-1);
    CANCEL.click();
    await wait(30);

    expect(document.querySelector(".a_table__multiple_panel")).toBeNull();
    expect(document.activeElement?.id).toBe("t_btn_multiple");
  });
});

describe("ATable column menu", () => {
  const openMenu = async() => {
    document.querySelector(".a_table__cell_action__btn").click();
    await wait();
    return document.querySelector(".a_table__th__dropdown__ul");
  };

  const PROPS = {
    isActionColumnVisible: true,
    isColumnsDnd: true,
    rowActions: [{ type: "button", text: "Edit", callback: () => {} }],
  };

  it("shows translation keys instead of hardcoded German texts", async() => {
    await mountTable({ props: PROPS });
    const MENU_TEXT = (await openMenu()).textContent;

    for (const key of ["_A_TABLE_COLUMNS_SEARCH_", "_A_TABLE_COLUMNS_SHOW_ALL_", "_A_TABLE_COLUMNS_HIDE_ALL_", "_A_TABLE_COLUMNS_RESET_", "_A_TABLE_COMPACT_VIEW_"]) {
      expect(MENU_TEXT).toContain(key);
    }
    for (const text of ["Suchen", "Alle einblenden", "Alle ausblenden", "Zurücksetzen", "Kompakte Ansicht"]) {
      expect(MENU_TEXT).not.toContain(text);
    }
  });

  it("sanitizes the HTML of the column label", async() => {
    await mountTable({
      props: {
        ...PROPS,
        columns: [{ id: "a", label: `<b>Bold</b><img src="x" onerror="window.xss = 1">`, keyLabel: "a" }, COLUMNS[1]],
      },
    });
    const LABEL = (await openMenu()).querySelector(".a_table__th__text");

    expect(LABEL.innerHTML).toContain("<b>Bold</b>");
    expect(LABEL.innerHTML).not.toContain("onerror");
  });

  it("emits the column ids without modelColumnsOrdering and keeps the focus at the edge on the other arrow", async() => {
    await mountTable({ props: { ...PROPS, columns: [...COLUMNS, { id: "c", label: "Gamma", keyLabel: "c" }] } });
    await openMenu();

    document.getElementById("t_down_1").click();
    await wait(30);

    expect(wrapper.emitted("changeColumnsOrdering")[0][0].modelColumnsOrdering).toEqual(["a", "c", "b"]);
    // the column is the last one now: there is no "down" arrow, the focus is on "up"
    expect(document.activeElement?.id).toBe("t_up_2");
  });

  it("marks the headers as draggable and has no aria-colindex", async() => {
    await mountTable({ props: PROPS });

    expect(wrapper.findAll(".a_table__th_draggable").length).toBe(2);
    expect(wrapper.find("[aria-colindex]").exists()).toBe(false);
  });
});
