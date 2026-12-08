import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  setIsMobileWidth,
} from "../../compositionAPI/AMobileAPI";
import {
  getData,
  mountTable as mountTableHelper,
  stubResizeObserver,
  wait,
} from "./mountTable";

const COLUMNS_SIX = ["a", "b", "c", "d", "e", "f"].map(id => ({ id, label: id.toUpperCase(), keyLabel: id }));

let wrapper;

const mountTable = async options => {
  wrapper = await mountTableHelper(options);
  return wrapper;
};

const getRows = () => wrapper.findAll(".a_table__body__row");

beforeAll(stubResizeObserver);

beforeEach(() => {
  setIsMobileWidth(true);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  setIsMobileWidth(false);
  document.body.innerHTML = "";
});

describe("ATable mobile", () => {
  it("renders the rows as a list with a description list per row", async() => {
    await mountTable();

    expect(wrapper.classes()).toContain("a_table_mobile");
    expect(getRows()).toHaveLength(3);
    expect(getRows()[0].attributes("role")).toBe("listitem");
    expect(getRows()[0].find("dl.a_table_mobile__dl").exists()).toBe(true);
  });

  it("shows countVisibleMobileColumns columns and the others after the toggle", async() => {
    await mountTable({ props: { columns: COLUMNS_SIX, countVisibleMobileColumns: 2 } });
    const row = () => getRows()[0];
    const countCells = () => row().findAll(".a_table_mobile__dl > *").length;
    const COUNT_COLLAPSED = countCells();

    const TOGGLE = row().find(".a_table_mobile__columns_btn_toggle");
    expect(TOGGLE.text()).toContain("_A_TABLE_MOBILE_TR_PLUS_FIELDS_{{count}}_");
    await TOGGLE.trigger("click");
    await wait();

    expect(countCells()).toBe(COUNT_COLLAPSED * 3);
    expect(row().find(".a_table_mobile__columns_btn_toggle").text()).toContain("_A_TABLE_MOBILE_TR_CLOSE_");
  });

  it("has no toggle when all columns fit", async() => {
    await mountTable({ props: { countVisibleMobileColumns: 4 } });

    expect(wrapper.find(".a_table_mobile__columns_btn_toggle").exists()).toBe(false);
  });

  it("opens the right preview in a modal, not in the side panel", async() => {
    await mountTable({ props: { preview: "right" } });
    await getRows()[1].trigger("click");
    await wait();

    expect(document.querySelector(".a_table__preview_right")).toBeNull();
    expect(document.querySelector(".a_modal")?.textContent).toContain("PREVIEW a2");
  });

  it("closes the preview when the view changes to desktop", async() => {
    await mountTable({ props: { preview: "right" } });
    await getRows()[0].trigger("click");
    await wait();
    expect(document.querySelector(".a_modal")).not.toBeNull();

    setIsMobileWidth(false);
    await wait();

    expect(document.querySelector(".a_modal")).toBeNull();
    expect(document.querySelector(".a_table__preview_right")).toBeNull();
  });

  it("stays a table with hasMobile false", async() => {
    await mountTable({ props: { hasMobile: false, data: getData([1]) } });

    expect(wrapper.classes()).not.toContain("a_table_mobile");
    expect(getRows()[0].attributes("role")).toBe("row");
  });
});
