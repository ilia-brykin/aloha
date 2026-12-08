import {
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
} from "vitest";

import {
  mountTable as mountTableHelper,
  stubResizeObserver,
  wait,
} from "./mountTable";

const COLUMNS_THREE = [
  { id: "a", label: "Alpha", keyLabel: "a" },
  { id: "b", label: "Beta", keyLabel: "b" },
  { id: "c", label: "Gamma", keyLabel: "c" },
];

let wrapper;

const mountTable = async(props = {}) => {
  wrapper = await mountTableHelper({
    props: {
      columns: COLUMNS_THREE,
      isColumnsDnd: true,
      ...props,
    },
  });
  return wrapper;
};

// jsdom has no DragEvent with dataTransfer: the handlers only need the event type
const fire = (element, type) => element.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));

const dragAndDrop = async(from, to) => {
  fire(from, "dragstart");
  fire(to, "dragenter");
  fire(to, "dragover");
  fire(to, "drop");
  fire(from, "dragend");
  await wait();
};

const getHeaders = () => [...wrapper.element.querySelectorAll(".a_table__head .a_table__th:not(.a_table__cell_action)")];
const getOrderings = () => (wrapper.emitted("changeColumnsOrdering") || []).map(([event]) => event.modelColumnsOrdering);

beforeAll(stubResizeObserver);

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = "";
});

describe("ATable columns drag and drop in the header", () => {
  it("moves a column to the place of another one", async() => {
    await mountTable();
    const [ALPHA, , GAMMA] = getHeaders();

    await dragAndDrop(ALPHA, GAMMA);

    expect(getOrderings()).toEqual([["b", "c", "a"]]);
  });

  it("moves a column to the left and uses the saved order", async() => {
    await mountTable({ modelColumnsOrdering: ["c", "a", "b"] });
    const HEADERS = getHeaders();
    expect(HEADERS.map(el => el.textContent)).toEqual(["Gamma", "Alpha", "Beta"]);

    await dragAndDrop(HEADERS[2], HEADERS[0]);

    expect(getOrderings()).toEqual([["b", "c", "a"]]);
  });

  it("maps the indexes of the visible headers to the order of all columns", async() => {
    await mountTable({ modelColumnsVisible: { a: true, b: false, c: true } });
    const HEADERS = getHeaders();
    expect(HEADERS.map(el => el.textContent)).toEqual(["Alpha", "Gamma"]);

    await dragAndDrop(HEADERS[0], HEADERS[1]);

    expect(getOrderings()).toEqual([["b", "c", "a"]]);
  });

  it("does not drag a locked column and not without isColumnsDnd", async() => {
    await mountTable({ columns: [{ ...COLUMNS_THREE[0], locked: true }, COLUMNS_THREE[1], COLUMNS_THREE[2]] });
    expect(getHeaders().map(el => el.getAttribute("draggable"))).toEqual([null, "true", "true"]);
    wrapper.unmount();

    await mountTable({ isColumnsDnd: false });
    expect(getHeaders().map(el => el.getAttribute("draggable"))).toEqual([null, null, null]);
  });

  it("is not draggable while the options are loading", async() => {
    await mountTable({ isLoadingOptions: true });

    expect(getHeaders().map(el => el.getAttribute("draggable"))).toEqual(["false", "false", "false"]);
  });

  it("removes the drag classes after the drop", async() => {
    await mountTable();
    const [ALPHA, BETA] = getHeaders();

    await dragAndDrop(ALPHA, BETA);

    expect(wrapper.element.querySelectorAll(".a_table__drag_element")).toHaveLength(0);
  });
});

describe("ATable columns drag and drop in the column menu", () => {
  it("moves a column in the list of the columns", async() => {
    await mountTable({
      isActionColumnVisible: true,
      rowActions: [{ type: "button", text: "Edit", callback: () => {} }],
    });
    document.querySelector(".a_table__cell_action__btn").click();
    await wait();
    const ITEMS = [...document.querySelectorAll(".a_table__th__dropdown__ul [draggable]")];
    expect(ITEMS).toHaveLength(3);

    await dragAndDrop(ITEMS[0], ITEMS[2]);

    expect(getOrderings()).toEqual([["b", "c", "a"]]);
  });
});
