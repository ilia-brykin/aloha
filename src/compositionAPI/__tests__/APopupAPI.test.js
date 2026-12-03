import {
  nextTick,
  ref,
} from "vue";
import {
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import APopupAPI, {
  closePopup,
  isCurrentPopupOpen,
  openPopup,
  togglePopup,
} from "../APopupAPI";

describe("APopupAPI", () => {
  beforeEach(() => {
    const { popupOpenIds } = APopupAPI();
    Object.keys(popupOpenIds.value).forEach(id => closePopup({ id }));
  });

  it("a popup is closed at the start", () => {
    expect(isCurrentPopupOpen({ id: "a" })).toBe(false);
  });

  it("openPopup and closePopup", () => {
    openPopup({ id: "a" });
    expect(isCurrentPopupOpen({ id: "a" })).toBe(true);
    expect(isCurrentPopupOpen({ id: "b" })).toBe(false);
    closePopup({ id: "a" });
    expect(isCurrentPopupOpen({ id: "a" })).toBe(false);
  });

  it("closePopup of an unknown id does nothing", () => {
    expect(() => closePopup({ id: "unknown" })).not.toThrow();
  });

  it("closePopup removes the id from popupOpenIds", () => {
    const { popupOpenIds } = APopupAPI();
    openPopup({ id: "a" });
    closePopup({ id: "a" });
    expect("a" in popupOpenIds.value).toBe(false);
  });

  it("togglePopup without a status switches", () => {
    togglePopup({ id: "a" });
    expect(isCurrentPopupOpen({ id: "a" })).toBe(true);
    togglePopup({ id: "a" });
    expect(isCurrentPopupOpen({ id: "a" })).toBe(false);
  });

  it("togglePopup with the status sets it", () => {
    togglePopup({ id: "a", statusOpen: true });
    togglePopup({ id: "a", statusOpen: true });
    expect(isCurrentPopupOpen({ id: "a" })).toBe(true);
    togglePopup({ id: "a", statusOpen: false });
    togglePopup({ id: "a", statusOpen: false });
    expect(isCurrentPopupOpen({ id: "a" })).toBe(false);
  });

  it("isPopupOpen follows the id", async() => {
    const { isPopupOpen } = APopupAPI({ id: "a" });
    expect(isPopupOpen.value).toBe(false);
    openPopup({ id: "a" });
    await nextTick();
    expect(isPopupOpen.value).toBe(true);
  });

  it("isPopupOpen follows idRef and its changes", async() => {
    const idRef = ref("a");
    const { isPopupOpen } = APopupAPI({ idRef });
    openPopup({ id: "b" });
    expect(isPopupOpen.value).toBe(false);
    idRef.value = "b";
    await nextTick();
    expect(isPopupOpen.value).toBe(true);
  });

  it("idRef wins over id", () => {
    openPopup({ id: "b" });
    const { isPopupOpen } = APopupAPI({ id: "a", idRef: ref("b") });
    expect(isPopupOpen.value).toBe(true);
  });

  it("isOnePopupOpen: none, one, many", async() => {
    const { isOnePopupOpen } = APopupAPI();
    expect(isOnePopupOpen.value).toBe(false);
    openPopup({ id: "a" });
    openPopup({ id: "b" });
    await nextTick();
    expect(isOnePopupOpen.value).toBe(true);
    closePopup({ id: "a" });
    await nextTick();
    expect(isOnePopupOpen.value).toBe(true);
    closePopup({ id: "b" });
    await nextTick();
    expect(isOnePopupOpen.value).toBe(false);
  });

  it("the default export gives the functions", () => {
    const API = APopupAPI();
    expect(API.openPopup).toBe(openPopup);
    expect(API.closePopup).toBe(closePopup);
    expect(API.togglePopup).toBe(togglePopup);
    expect(API.isCurrentPopupOpen).toBe(isCurrentPopupOpen);
  });

  it("works without arguments", () => {
    expect(() => APopupAPI()).not.toThrow();
    expect(APopupAPI().isPopupOpen.value).toBe(false);
  });
});
