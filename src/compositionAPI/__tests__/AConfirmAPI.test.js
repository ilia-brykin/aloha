import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import AConfirmAPI, {
  changeConfirmOptions,
  closeConfirm,
  confirmOptions,
  isModalHidden,
  openConfirm,
} from "../AConfirmAPI";

describe("AConfirmAPI", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    confirmOptions.value = {};
    isModalHidden.value = true;
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it("the default export gives the refs and the functions", () => {
    const API = AConfirmAPI();
    expect(API.confirmOptions).toBe(confirmOptions);
    expect(API.isModalHidden).toBe(isModalHidden);
    expect(API.openConfirm).toBe(openConfirm);
    expect(API.closeConfirm).toBe(closeConfirm);
    expect(API.changeConfirmOptions).toBe(changeConfirmOptions);
  });

  it("the modal is hidden at the start", () => {
    expect(isModalHidden.value).toBe(true);
    expect(confirmOptions.value).toEqual({});
  });

  it("changeConfirmOptions sets the options and keeps the other ones", () => {
    changeConfirmOptions({ headerText: "A", size: "lg" });
    changeConfirmOptions({ headerText: "B" });
    expect(confirmOptions.value).toEqual({ headerText: "B", size: "lg" });
  });

  it("changeConfirmOptions without arguments changes nothing", () => {
    changeConfirmOptions();
    expect(confirmOptions.value).toEqual({});
  });

  it("openConfirm sets the options and shows the modal", () => {
    openConfirm({ headerText: "Delete?", saveButtonText: "Yes" });
    expect(isModalHidden.value).toBe(false);
    expect(confirmOptions.value).toEqual({ headerText: "Delete?", saveButtonText: "Yes" });
  });

  it("openConfirm without arguments shows the modal", () => {
    openConfirm();
    expect(isModalHidden.value).toBe(false);
  });

  it("closeConfirm hides the modal and clears the options after the timeout", () => {
    openConfirm({ headerText: "X" });
    closeConfirm();
    expect(isModalHidden.value).toBe(true);
    expect(confirmOptions.value).toEqual({ headerText: "X" });
    vi.runAllTimers();
    expect(confirmOptions.value).toEqual({});
  });

  it("closeConfirm(true) calls the close callback", () => {
    const close = vi.fn();
    openConfirm({ close });
    closeConfirm(true);
    expect(close).toHaveBeenCalledTimes(1);
    expect(isModalHidden.value).toBe(true);
  });

  it("closeConfirm without the flag does not call the close callback", () => {
    const close = vi.fn();
    openConfirm({ close });
    closeConfirm();
    expect(close).not.toHaveBeenCalled();
  });

  it("closeConfirm(true) without a callback works", () => {
    openConfirm({ close: "not a function" });
    expect(() => closeConfirm(true)).not.toThrow();
    expect(isModalHidden.value).toBe(true);
  });
});
