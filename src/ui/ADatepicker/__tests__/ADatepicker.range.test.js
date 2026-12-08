import {
  nextTick,
} from "vue";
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
  mount,
} from "@vue/test-utils";
import {
  ADatepicker,
} from "../../../index";

const wrappers = [];

const mountDatepicker = (props = {}) => {
  const wrapper = mount(ADatepicker, {
    props: {
      id: "period",
      label: "Period",
      modelValue: undefined,
      format: "DD.MM.YYYY",
      formatSave: "YYYY-MM-DD",
      range: true,
      ...props,
    },
    attachTo: document.body,
  });
  wrappers.push(wrapper);
  return wrapper;
};

const input = wrapper => wrapper.get("input").element;
const popup = () => document.querySelector(".a_datepicker__popup");
const flush = async() => {
  await nextTick();
  vi.runOnlyPendingTimers();
  await nextTick();
};
const type = async(element, value) => {
  element.value = value;
  element.dispatchEvent(new Event("input", { bubbles: true }));
  await nextTick();
};
const pressEnter = async element => {
  element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  await flush();
};
const open = async wrapper => {
  input(wrapper).focus();
  await flush();
};
// the day button of a panel by its text for screen readers, e.g. "10.03.2025"
const clickDay = async(panelIndex, date) => {
  const PANEL = popup().querySelectorAll(".a_datepicker__range_wrapper > .a_datepicker__calendar")[panelIndex];
  const BUTTON = [...PANEL.querySelectorAll(".a_datepicker__panel__button")].find(button => button.textContent.endsWith(date));
  BUTTON.click();
  await flush();
};
const panels = () => popup().querySelectorAll(".a_datepicker__range_wrapper > .a_datepicker__calendar");
// "year-month" of the panels (month from 0) by the day 10 (15 is today with more text)
const months = () => [...panels()].map(panel => {
  const [, , MONTH, YEAR] = [...panel.querySelectorAll(".a_datepicker__panel__button")]
    .map(button => button.textContent.match(/(\d\d)\.(\d\d)\.(\d{4})$/))
    .find(match => match && match[1] === "10");
  return `${ YEAR }-${ Number(MONTH) - 1 }`;
});
const dayClasses = (panelIndex, date) => {
  const BUTTON = [...panels()[panelIndex].querySelectorAll(".a_datepicker__panel__button")].find(button => button.textContent.endsWith(date));
  return BUTTON.closest("td").className;
};
const hoverDay = async(panelIndex, date) => {
  const BUTTON = [...panels()[panelIndex].querySelectorAll(".a_datepicker__panel__button")].find(button => button.textContent.endsWith(date));
  BUTTON.closest("td").dispatchEvent(new MouseEvent("mouseenter"));
  await flush();
};
const lastModel = wrapper => wrapper.emitted("update:modelValue")?.at(-1)?.[0];

describe("ADatepicker range", () => {
  beforeAll(() => {
    globalThis.ResizeObserver = globalThis.ResizeObserver || class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 2, 15));
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it("shows the model as start and end with the separator", async() => {
    const wrapper = mountDatepicker({ modelValue: ["2025-03-01", "2025-03-15"] });
    await flush();
    expect(input(wrapper).value).toBe("01.03.2025 ~ 15.03.2025");

    await wrapper.setProps({ rangeSeparator: "–" });
    expect(input(wrapper).value).toBe("01.03.2025 – 15.03.2025");
  });

  it("shows nothing for an incomplete or invalid model", async() => {
    const wrapper = mountDatepicker({ modelValue: ["2025-03-01"] });
    await flush();
    expect(input(wrapper).value).toBe("");

    await wrapper.setProps({ modelValue: ["2025-03-01", "nonsense"] });
    expect(input(wrapper).value).toBe("");
  });

  it("shows two following months, « ‹ only left, › » only right, the months go together", async() => {
    const wrapper = mountDatepicker();
    await flush();
    await open(wrapper);
    expect(panels()).toHaveLength(2);
    expect(months()).toEqual(["2025-2", "2025-3"]);
    expect(panels()[0].querySelector(".a_datepicker__icon_next_month")).toBeNull();
    expect(panels()[0].querySelector(".a_datepicker__icon_next_year")).toBeNull();
    expect(panels()[1].querySelector(".a_datepicker__icon_last_month")).toBeNull();
    expect(panels()[1].querySelector(".a_datepicker__icon_last_year")).toBeNull();

    panels()[1].querySelector(".a_datepicker__icon_next_month").click();
    await flush();
    expect(months()).toEqual(["2025-3", "2025-4"]);

    panels()[0].querySelector(".a_datepicker__icon_last_year").click();
    await flush();
    expect(months()).toEqual(["2024-3", "2024-4"]);
  });

  it("the first click is the start, the second the end (also in the same month), the popup closes", async() => {
    const wrapper = mountDatepicker();
    await flush();
    await open(wrapper);

    await clickDay(0, "10.03.2025");
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    expect(dayClasses(0, "10.03.2025")).toContain("actived");

    await clickDay(0, "20.03.2025");
    expect(lastModel(wrapper)).toEqual(["2025-03-10", "2025-03-20"]);
    expect(popup()).toBeNull();
  });

  it("marks the range in both months and takes the end in the right month", async() => {
    const wrapper = mountDatepicker();
    await flush();
    await open(wrapper);

    await clickDay(0, "28.03.2025");
    await clickDay(1, "03.04.2025");
    expect(lastModel(wrapper)).toEqual(["2025-03-28", "2025-04-03"]);

    await open(wrapper);
    expect(dayClasses(0, "28.03.2025")).toContain("actived");
    expect(dayClasses(0, "31.03.2025")).toContain("inrange");
    expect(dayClasses(1, "02.04.2025")).toContain("inrange");
    expect(dayClasses(1, "03.04.2025")).toContain("actived");
    expect(dayClasses(1, "04.04.2025")).not.toContain("inrange");
    // the days of the other month are not marked (they are in the other panel)
    expect(dayClasses(0, "01.04.2025")).not.toContain("inrange");
    expect(dayClasses(1, "31.03.2025")).not.toContain("inrange");
  });

  it("a click after a complete range starts again, a day before the start selects backwards", async() => {
    const wrapper = mountDatepicker({ modelValue: ["2025-03-01", "2025-03-05"] });
    await flush();
    await open(wrapper);

    await clickDay(1, "02.04.2025");
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    expect(dayClasses(0, "01.03.2025")).not.toContain("actived");

    await clickDay(0, "12.03.2025");
    expect(lastModel(wrapper)).toEqual(["2025-03-12", "2025-04-02"]);
  });

  it("marks the range to the day under the mouse, forwards and backwards", async() => {
    const wrapper = mountDatepicker();
    await flush();
    await open(wrapper);

    await clickDay(0, "10.03.2025");
    await hoverDay(1, "02.04.2025");
    expect(dayClasses(0, "11.03.2025")).toContain("inrange");
    expect(dayClasses(1, "02.04.2025")).toContain("inrange");
    expect(dayClasses(1, "03.04.2025")).not.toContain("inrange");
    expect(dayClasses(0, "09.03.2025")).not.toContain("inrange");

    await hoverDay(0, "07.03.2025");
    expect(dayClasses(0, "07.03.2025")).toContain("inrange");
    expect(dayClasses(0, "09.03.2025")).toContain("inrange");
    expect(dayClasses(0, "10.03.2025")).toContain("actived");
    expect(dayClasses(0, "11.03.2025")).not.toContain("inrange");

    panels()[0].querySelector("table").dispatchEvent(new MouseEvent("mouseleave"));
    await flush();
    expect(dayClasses(0, "09.03.2025")).not.toContain("inrange");
  });

  it("takes a typed range and rejects a range with the end before the start", async() => {
    const wrapper = mountDatepicker();
    await flush();
    await open(wrapper);

    await type(input(wrapper), "02.04.2025 ~ 10.04.2025");
    await pressEnter(input(wrapper));
    expect(lastModel(wrapper)).toEqual(["2025-04-02", "2025-04-10"]);

    await type(input(wrapper), "10.05.2025 ~ 02.05.2025");
    await pressEnter(input(wrapper));
    await type(input(wrapper), "10.05.2025");
    await pressEnter(input(wrapper));

    expect(wrapper.emitted("inputError")).toEqual([["10.05.2025 ~ 02.05.2025"], ["10.05.2025"]]);
    expect(lastModel(wrapper)).toEqual(["2025-04-02", "2025-04-10"]);
  });

  it("takes a typed range with an own separator", async() => {
    const wrapper = mountDatepicker({ rangeSeparator: "-" });
    await flush();
    await open(wrapper);

    await type(input(wrapper), "02.04.2025 - 10.04.2025");
    await pressEnter(input(wrapper));

    expect(lastModel(wrapper)).toEqual(["2025-04-02", "2025-04-10"]);
  });

  it("checks min-date for a typed range", async() => {
    const wrapper = mountDatepicker({ minDate: "2025-04-05" });
    await flush();
    await open(wrapper);

    await type(input(wrapper), "02.04.2025 ~ 10.04.2025");
    await pressEnter(input(wrapper));

    expect(wrapper.emitted("inputError")).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
  });

  it("selects a range with a default shortcut and closes the calendar", async() => {
    const wrapper = mountDatepicker();
    await flush();
    await open(wrapper);
    const SHORTCUTS = popup().querySelectorAll(".a_datepicker__shortcuts_wrapper__shortcuts");
    expect(SHORTCUTS).toHaveLength(4);

    SHORTCUTS[0].click(); // next 7 days
    await flush();

    expect(lastModel(wrapper)).toEqual(["2025-03-15", "2025-03-22"]);
    expect(popup()).toBeNull();
  });

  it("selects a range with an own shortcut with start and end", async() => {
    const wrapper = mountDatepicker({ shortcuts: [{ text: "January", start: "2025-01-01", end: "2025-01-31" }] });
    await flush();
    await open(wrapper);

    popup().querySelector(".a_datepicker__shortcuts_wrapper__shortcuts").click();
    await flush();

    expect(lastModel(wrapper)).toEqual(["2025-01-01", "2025-01-31"]);
  });

  it("has no shortcuts with shortcuts false", async() => {
    const wrapper = mountDatepicker({ shortcuts: false });
    await flush();
    await open(wrapper);

    expect(popup().querySelector(".a_datepicker__shortcuts_wrapper")).toBeNull();
  });

  it("clears the range to an empty array", async() => {
    const wrapper = mountDatepicker({ modelValue: ["2025-03-01", "2025-03-15"] });
    await flush();

    wrapper.vm.clearDate();
    await flush();

    expect(lastModel(wrapper)).toEqual([]);
    expect(wrapper.emitted("clear")).toBeTruthy();
  });
});

describe("ADatepicker click outside", () => {
  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    vi.useRealTimers();
  });

  it("does not listen to clicks when the calendar was closed with Enter before the listener was set", async() => {
    vi.useFakeTimers();
    const errors = [];
    const onError = event => errors.push(event.error?.message);
    window.addEventListener("error", onError);
    const wrapper = mountDatepicker({ range: false });
    await nextTick();
    input(wrapper).focus();
    await nextTick();
    await type(input(wrapper), "05.03.2025");
    input(wrapper).dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await nextTick();
    expect(popup()).toBeNull();

    vi.advanceTimersByTime(500); // the listener of the click outside is set after 300ms
    document.body.click();
    await nextTick();
    window.removeEventListener("error", onError);

    expect(errors).toEqual([]);
  });
});
