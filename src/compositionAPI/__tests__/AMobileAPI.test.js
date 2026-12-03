import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import AMobileAPI, {
  isMobileWidth,
  mobileBreakpoint,
  setIsMobileWidth,
} from "../AMobileAPI";

import EventBus from "../../utils/EventBus";

describe("AMobileAPI", () => {
  afterEach(() => {
    setIsMobileWidth(false);
    mobileBreakpoint.value = undefined;
  });

  it("the default export gives the refs and the function", () => {
    const API = AMobileAPI();
    expect(API.isMobileWidth).toBe(isMobileWidth);
    expect(API.mobileBreakpoint).toBe(mobileBreakpoint);
    expect(API.setIsMobileWidth).toBe(setIsMobileWidth);
  });

  it("setIsMobileWidth(true) sets the ref and the class of the body", () => {
    setIsMobileWidth(true);
    expect(isMobileWidth.value).toBe(true);
    expect(document.body.classList.contains("a_mobile")).toBe(true);
  });

  it("setIsMobileWidth(false) removes the class", () => {
    setIsMobileWidth(true);
    setIsMobileWidth(false);
    expect(isMobileWidth.value).toBe(false);
    expect(document.body.classList.contains("a_mobile")).toBe(false);
  });

  it("setting twice does not duplicate the class", () => {
    setIsMobileWidth(true);
    setIsMobileWidth(true);
    expect(document.body.className.split(" ").filter(name => name === "a_mobile")).toHaveLength(1);
  });

  it("emits updateViewOnResize with the value", () => {
    const callback = vi.fn();
    EventBus.$on("updateViewOnResize", callback);
    setIsMobileWidth(true);
    setIsMobileWidth(false);
    EventBus.$off("updateViewOnResize", callback);
    expect(callback.mock.calls).toEqual([[true], [false]]);
  });

  it("keeps other classes of the body", () => {
    document.body.classList.add("other");
    setIsMobileWidth(true);
    setIsMobileWidth(false);
    expect(document.body.classList.contains("other")).toBe(true);
    document.body.classList.remove("other");
  });

  it("mobileBreakpoint is a ref that can be set", () => {
    mobileBreakpoint.value = 768;
    expect(AMobileAPI().mobileBreakpoint.value).toBe(768);
  });
});
