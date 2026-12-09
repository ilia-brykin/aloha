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

  it("does not use the virtual scrolling for a tree", async() => {
    await mountTable({ isTree: true, keyChildren: "children" });
    expect(getRows()).toHaveLength(COUNT);
  });
});
