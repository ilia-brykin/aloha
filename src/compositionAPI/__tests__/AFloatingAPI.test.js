import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  getFloatingMiddleware,
  getFloatingProps,
  startFloatingPosition,
} from "../AFloatingAPI";
import {
  componentsPluginOptions,
} from "../../plugins/AComponentsPlugin";

const getNames = middleware => middleware.map(item => item.name);

describe("getFloatingMiddleware", () => {
  it("builds offset, flip, shift in this order", () => {
    const MIDDLEWARE = getFloatingMiddleware({
      floatingFlip: { use: true },
      floatingOffset: 4,
      floatingShift: { use: true },
      placement: "bottom-start",
    });
    expect(getNames(MIDDLEWARE)).toEqual(["offset", "flip", "shift"]);
  });

  it("skips offset 0, flip and shift with use: false", () => {
    const MIDDLEWARE = getFloatingMiddleware({
      floatingFlip: { use: false },
      floatingOffset: 0,
      floatingShift: { use: false },
      placement: "bottom",
    });
    expect(MIDDLEWARE).toEqual([]);
  });

  it("uses autoPlacement instead of flip for auto placements", () => {
    const MIDDLEWARE = getFloatingMiddleware({
      floatingFlip: { use: true },
      placement: "auto-start",
    });
    expect(getNames(MIDDLEWARE)).toEqual(["autoPlacement"]);
    expect(MIDDLEWARE[0].options.alignment).toBe("start");
  });

  it("passes limitShift with limiter: true and drops use and limiter", () => {
    const [SHIFT] = getFloatingMiddleware({
      floatingShift: { use: true, limiter: true, padding: 8 },
      placement: "bottom",
    });
    expect(SHIFT.options.padding).toBe(8);
    expect(SHIFT.options.use).toBeUndefined();
    expect(typeof SHIFT.options.limiter.fn).toBe("function");
  });

  it("appends middleware and puts the arrow last with the padding of a function", () => {
    const arrowElement = document.createElement("div");
    const arrowPadding = vi.fn(() => 7);
    const MIDDLEWARE = getFloatingMiddleware({
      arrowElement,
      arrowPadding,
      floatingShift: { use: true },
      middlewareAppend: [{ name: "size", fn: () => ({}) }],
      placement: "top",
    });
    expect(getNames(MIDDLEWARE)).toEqual(["shift", "size", "arrow"]);
    const OPTIONS = MIDDLEWARE[2].options({
      placement: "top",
      rects: { floating: "f", reference: "r" },
    });
    expect(OPTIONS).toEqual({ element: arrowElement, padding: 7 });
    expect(arrowPadding).toHaveBeenCalledWith({ popper: "f", reference: "r", placement: "top" });
  });
});

describe("getFloatingProps", () => {
  it("has the defaults of the component", () => {
    const PROPS = getFloatingProps({ componentName: "ATestFloating", floatingOffset: 6, placement: "top" });
    expect(PROPS.floatingOffset.default()).toBe(6);
    expect(PROPS.placement.default()).toBe("top");
    expect(PROPS.floatingShift.default()).toEqual({ use: true, limiter: true });
    expect(PROPS.placement.validator("auto-end")).toBe(true);
    expect(PROPS.placement.validator("middle")).toBe(false);
  });

  it("returns a copy of an object default", () => {
    const PROPS = getFloatingProps({ componentName: "ATestFloating" });
    expect(PROPS.floatingFlip.default()).not.toBe(PROPS.floatingFlip.default());
  });

  it("takes the defaults of AComponentsPlugin", () => {
    componentsPluginOptions.ATestFloating = { props: { floatingOffset: 12 } };
    try {
      const PROPS = getFloatingProps({ componentName: "ATestFloating", floatingOffset: 6 });
      expect(PROPS.floatingOffset.default()).toBe(12);
    } finally {
      delete componentsPluginOptions.ATestFloating;
    }
  });
});

describe("startFloatingPosition", () => {
  it("returns undefined without the elements", () => {
    expect(startFloatingPosition({
      getFloating: () => undefined,
      getReference: () => document.body,
    })).toBeUndefined();
  });
});
