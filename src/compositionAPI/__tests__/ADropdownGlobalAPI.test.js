import {
  describe,
  expect,
  it,
} from "vitest";

import ADropdownGlobalAPI from "../ADropdownGlobalAPI";

describe("ADropdownGlobalAPI", () => {
  it("is closed at the start", () => {
    const { closeDropdownGlobal, isDropdownGlobalOpen } = ADropdownGlobalAPI();
    closeDropdownGlobal();
    expect(isDropdownGlobalOpen.value).toBe(false);
  });

  it("opens and closes", () => {
    const { closeDropdownGlobal, isDropdownGlobalOpen, openDropdownGlobal } = ADropdownGlobalAPI();
    openDropdownGlobal();
    expect(isDropdownGlobalOpen.value).toBe(true);
    closeDropdownGlobal();
    expect(isDropdownGlobalOpen.value).toBe(false);
  });

  it("the state is shared between the calls", () => {
    const A = ADropdownGlobalAPI();
    const B = ADropdownGlobalAPI();
    expect(A.isDropdownGlobalOpen).toBe(B.isDropdownGlobalOpen);
    A.openDropdownGlobal();
    expect(B.isDropdownGlobalOpen.value).toBe(true);
    B.closeDropdownGlobal();
    expect(A.isDropdownGlobalOpen.value).toBe(false);
  });

  it("opening twice keeps it open", () => {
    const { closeDropdownGlobal, isDropdownGlobalOpen, openDropdownGlobal } = ADropdownGlobalAPI();
    openDropdownGlobal();
    openDropdownGlobal();
    expect(isDropdownGlobalOpen.value).toBe(true);
    closeDropdownGlobal();
  });
});
