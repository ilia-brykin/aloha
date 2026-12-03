import {
  nextTick,
  ref,
} from "vue";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import FocusByDestroyAPI from "../FocusByDestroyAPI";

const addButton = id => {
  const BUTTON = document.createElement("button");
  BUTTON.id = id;
  BUTTON.className = `class_${ id }`;
  document.body.appendChild(BUTTON);
  return BUTTON;
};

const create = props => FocusByDestroyAPI({
  selectorClose: ref(props.selectorClose),
  selectorCloseIds: ref(props.selectorCloseIds),
});

describe("FocusByDestroyAPI", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("focuses the element of selectorClose after 300 ms", () => {
    const BUTTON = addButton("a");
    const { setFocusByDestroy } = create({ selectorClose: ".class_a" });
    setFocusByDestroy();
    expect(document.activeElement).not.toBe(BUTTON);
    vi.advanceTimersByTime(299);
    expect(document.activeElement).not.toBe(BUTTON);
    vi.advanceTimersByTime(1);
    expect(document.activeElement).toBe(BUTTON);
  });

  it("selectorCloseIds is an id (string)", () => {
    const BUTTON = addButton("a");
    const { setFocusByDestroy } = create({ selectorCloseIds: "a" });
    setFocusByDestroy();
    vi.runAllTimers();
    expect(document.activeElement).toBe(BUTTON);
  });

  it("selectorCloseIds is a list of ids, the first one found gets the focus", () => {
    const B = addButton("b");
    const { setFocusByDestroy } = create({ selectorCloseIds: ["a", "b", "c"] });
    addButton("c");
    setFocusByDestroy();
    vi.runAllTimers();
    expect(document.activeElement).toBe(B);
  });

  it("selectorClose is a list of selectors", () => {
    addButton("a");
    const B = addButton("b");
    const { setFocusByDestroy } = create({ selectorClose: [".missing", ".class_b"] });
    setFocusByDestroy();
    vi.runAllTimers();
    expect(document.activeElement).toBe(B);
  });

  it("the ids are tried before selectorClose", () => {
    const A = addButton("a");
    addButton("b");
    const { setFocusByDestroy } = create({ selectorCloseIds: "a", selectorClose: ".class_b" });
    setFocusByDestroy();
    vi.runAllTimers();
    expect(document.activeElement).toBe(A);
  });

  it("without selectors and without fallback nothing happens", () => {
    const { setFocusByDestroy } = create({});
    setFocusByDestroy();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("calls the fallback when no element is found", () => {
    const fallback = vi.fn();
    const { setFocusByDestroy } = create({ selectorClose: ".missing" });
    setFocusByDestroy({ fallback });
    expect(fallback).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("calls the fallback when there are no selectors", () => {
    const fallback = vi.fn();
    const { setFocusByDestroy } = create({});
    setFocusByDestroy({ fallback });
    vi.runAllTimers();
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("does not call the fallback when the element got the focus", () => {
    addButton("a");
    const fallback = vi.fn();
    const { setFocusByDestroy } = create({ selectorCloseIds: "a" });
    setFocusByDestroy({ fallback });
    vi.runAllTimers();
    expect(fallback).not.toHaveBeenCalled();
  });

  it("the selectors are read when the function is called, not when the timer fires", async() => {
    const BUTTON_A = addButton("a");
    const addresses = ref(".class_a");
    const { setFocusByDestroy } = FocusByDestroyAPI({
      selectorClose: addresses,
      selectorCloseIds: ref(undefined),
    });
    setFocusByDestroy();
    addresses.value = ".class_b";
    await nextTick();
    vi.runAllTimers();
    expect(document.activeElement).toBe(BUTTON_A);
  });

  it("ignores a selector of a wrong type", () => {
    const { setFocusByDestroy } = create({ selectorClose: 5, selectorCloseIds: 7 });
    setFocusByDestroy();
    expect(vi.getTimerCount()).toBe(0);
  });
});
