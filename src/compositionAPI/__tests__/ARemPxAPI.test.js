import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import ARemPxAPI, {
  defaultRemPx,
  remPx,
  scalePxWithRem,
} from "../ARemPxAPI";

describe("ARemPxAPI", () => {
  let remPxOld;

  beforeEach(() => {
    remPxOld = remPx.value;
  });

  afterEach(() => {
    remPx.value = remPxOld;
    defaultRemPx.value = 16;
  });

  it("the default export gives remPx and scalePxWithRem", () => {
    const API = ARemPxAPI();
    expect(API.remPx).toBe(remPx);
    expect(API.scalePxWithRem).toBe(scalePxWithRem);
  });

  it("the default base is 16", () => {
    expect(defaultRemPx.value).toBe(16);
  });

  it("remPx is a number", () => {
    expect(typeof remPx.value).toBe("number");
  });

  it("the same size returns the same value", () => {
    remPx.value = 16;
    expect(scalePxWithRem(24)).toBe(24);
  });

  it("scales with the font size of the root", () => {
    remPx.value = 20;
    expect(scalePxWithRem(16)).toBe(20);
    expect(scalePxWithRem(32)).toBe(40);
    remPx.value = 8;
    expect(scalePxWithRem(16)).toBe(8);
  });

  it("zero and negative numbers are scaled", () => {
    remPx.value = 32;
    expect(scalePxWithRem(0)).toBe(0);
    expect(scalePxWithRem(-10)).toBe(-20);
  });

  it("baseRemPx changes the base", () => {
    remPx.value = 20;
    expect(scalePxWithRem(10, { baseRemPx: 10 })).toBe(20);
    expect(scalePxWithRem(10, { baseRemPx: 20 })).toBe(10);
  });

  it("defaultRemPx changes the default base", () => {
    remPx.value = 20;
    defaultRemPx.value = 10;
    expect(scalePxWithRem(10)).toBe(20);
  });

  it.each([
    ["16px", "16px"],
    [undefined, undefined],
    [null, null],
    ["", ""],
  ])("%s is not a number and stays", (value, expected) => {
    remPx.value = 20;
    expect(scalePxWithRem(value)).toBe(expected);
  });

  it("an object stays the same object", () => {
    const OBJECT = {};
    expect(scalePxWithRem(OBJECT)).toBe(OBJECT);
  });
});
