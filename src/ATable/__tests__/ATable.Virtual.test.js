import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  getData,
  mountTable as mountTableHelper,
  stubResizeObserver,
  wait,
} from "./mountTable";

const ROW_SIZE = 40;
const COUNT = 1000;
const ids = count => Array.from({ length: count }, (_, index) => index + 1);

let wrapper;

const mountTable = async(props = {}) => {
  wrapper = await mountTableHelper({
    props: { isVirtual: true, virtualItemSize: ROW_SIZE, data: getData(ids(COUNT)), keyId: "id", ...props },
  });
  return wrapper;
};

const getRows = () => Array.from(document.querySelectorAll(".a_table__body__row"));
const getPositions = () => getRows().map(row => Number(row.getAttribute("aria-rowindex")));
const scrollTable = async(element, top) => {
  if (element === window) {
    Object.defineProperty(window, "scrollY", { configurable: true, value: top });
    window.dispatchEvent(new Event("scroll"));
  } else {
    element.scrollTop = top;
    element.dispatchEvent(new Event("scroll"));
  }
  await wait(30);
};

beforeAll(stubResizeObserver);

beforeEach(() => {
  vi.stubGlobal("requestAnimationFrame", cb => setTimeout(cb, 0));
  vi.stubGlobal("cancelAnimationFrame", id => clearTimeout(id));
  Object.defineProperty(HTMLElement.prototype, "clientHeight", {
    configurable: true,
    get() {
      return this.classList?.contains("a_table") ? 400 : 0;
    },
  });
  Object.defineProperty(window, "innerHeight", { configurable: true, value: 600 });
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  HTMLElement.prototype.getBoundingClientRect = function() {
    const TABLE = this.closest?.(".a_table_virtual");
    let TOP = 0;
    if (this.classList.contains("a_table__body")) {
      TOP = TABLE ? -TABLE.scrollTop : -window.scrollY;
    }
    return { top: TOP, left: 0, right: 0, bottom: TOP, width: 0, height: 0, x: 0, y: TOP };
  };
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
});

describe("ATable virtual scrolling", () => {
  it("renders only a part of the rows with aria-rowcount and aria-rowindex", async() => {
    await mountTable({ virtualHeight: 400 });
    expect(getRows().length).toBeGreaterThan(0);
    expect(getRows().length).toBeLessThan(40);
    expect(document.querySelector(".a_table").getAttribute("aria-rowcount")).toBe(`${ COUNT + 1 }`);
    expect(getPositions()[0]).toBe(2); // the header is the row 1
    expect(document.querySelector(".a_table__body").style.height).toBe(`${ COUNT * ROW_SIZE }px`);
    expect(getRows()[0].style.height).toBe(`${ ROW_SIZE }px`);
  });

  it("renders all rows without isVirtual or below virtualMinItems", async() => {
    await mountTable({ isVirtual: false, data: getData(ids(150)) });
    await wait(300);
    expect(getRows()).toHaveLength(150);
    expect(document.querySelector(".a_table").hasAttribute("aria-rowcount")).toBe(false);
    wrapper.unmount();
    await mountTable({ data: getData(ids(50)) });
    expect(getRows()).toHaveLength(50);
  });

  it("renders the rows of the scrolled position in the table with virtualHeight", async() => {
    await mountTable({ virtualHeight: 400 });
    const TABLE = document.querySelector(".a_table");
    await scrollTable(TABLE, ROW_SIZE * 500);
    expect(getPositions()).toContain(502);
    expect(getPositions()).not.toContain(2);
    expect(getRows()[0].textContent).not.toContain("a1");
  });

  it("scrolls the page without virtualHeight", async() => {
    await mountTable();
    await scrollTable(window, ROW_SIZE * 300);
    expect(getPositions()).toContain(302);
    expect(getPositions()).not.toContain(2);
    expect(getRows().length).toBeLessThan(40);
  });

  describe("tree", () => {
    // 100 rows with 10 children each
    const TREE = ids(100).map(id => ({
      id,
      a: `a${ id }`,
      b: `b${ id }`,
      children: ids(10).map(childId => ({ id: id * 100 + childId, a: `a${ id }.${ childId }`, b: `b${ id }.${ childId }` })),
    }));
    const mountTree = props => mountTable({ data: TREE, isTree: true, keyChildren: "children", virtualHeight: 400, ...props });
    const getRow = text => getRows().find(row => row.querySelector(".a_table__td")?.textContent.trim() === text);

    it("collapsed rows: a flat list of the parents with aria-level, aria-posinset and aria-setsize", async() => {
      await mountTree();

      expect(document.querySelector(".a_table").getAttribute("aria-rowcount")).toBe("101");
      expect(document.querySelector(".a_table__body").style.height).toBe(`${ 100 * ROW_SIZE }px`);
      const ROWS = getRows();
      expect(ROWS.length).toBeLessThan(40);
      expect(ROWS[0].getAttribute("aria-level")).toBe("1");
      expect(ROWS[0].getAttribute("aria-posinset")).toBe("1");
      expect(ROWS[0].getAttribute("aria-setsize")).toBe("100");
      expect(ROWS[0].getAttribute("aria-expanded")).toBe("false");
      // the rows do not render their children
      expect(getRow("a1.1")).toBeUndefined();
    });

    it("a click opens a row: its children follow it in the flat list, a second click closes it", async() => {
      await mountTree();
      getRow("a1").click();
      await wait(30);

      expect(document.querySelector(".a_table").getAttribute("aria-rowcount")).toBe("111");
      expect(document.querySelector(".a_table__body").style.height).toBe(`${ 110 * ROW_SIZE }px`);
      expect(getRow("a1").getAttribute("aria-expanded")).toBe("true");
      const CHILD = getRow("a1.1");
      expect(CHILD.getAttribute("aria-level")).toBe("2");
      expect(CHILD.getAttribute("aria-posinset")).toBe("1");
      expect(CHILD.getAttribute("aria-setsize")).toBe("10");
      expect(CHILD.getAttribute("aria-rowindex")).toBe("3");
      expect(getRow("a2").getAttribute("aria-rowindex")).toBe("13");

      getRow("a1").click();
      await wait(30);
      expect(document.querySelector(".a_table").getAttribute("aria-rowcount")).toBe("101");
      expect(getRow("a1.1")).toBeUndefined();
    });

    it("the row with the focus stays in the DOM when it is scrolled away, without the focus it goes", async() => {
      await mountTree();
      const ROW = getRow("a2");
      ROW.focus();
      await wait(30);

      await scrollTable(document.querySelector(".a_table"), 80 * ROW_SIZE);
      const PINNED = getRow("a2");
      expect(PINNED).toBe(ROW);
      expect(document.activeElement).toBe(ROW);
      expect(PINNED.style.position).toBe("absolute");
      expect(getRow("a1")).toBeUndefined();
      // the row is placed at its own place in the list (relative to the window of the rendered rows)
      const WINDOW_TOP = parseFloat(document.querySelector(".a_table__virtual_window").style.top);
      expect(WINDOW_TOP + parseFloat(PINNED.style.top)).toBe(1 * ROW_SIZE);

      // Enter on the pinned row opens it, the focus stays
      ROW.dispatchEvent(new KeyboardEvent("keydown", { keyCode: 13, bubbles: true }));
      await wait(30);
      expect(document.querySelector(".a_table").getAttribute("aria-rowcount")).toBe("111");
      expect(document.activeElement).toBe(ROW);

      ROW.blur();
      await wait(30);
      expect(getRow("a2")).toBeUndefined();
    });

    it("is-tree-opened: all rows are open, scrolling renders the rows of the flat list", async() => {
      await mountTree({ isTreeOpened: true });

      expect(document.querySelector(".a_table").getAttribute("aria-rowcount")).toBe("1101");
      await scrollTable(document.querySelector(".a_table"), 550 * ROW_SIZE);
      // the row 51 is the shown row 550 (index): aria-rowindex 551 + header
      expect(getRow("a51").getAttribute("aria-rowindex")).toBe("552");
      expect(getRow("a1")).toBeUndefined();
    });
  });
});
