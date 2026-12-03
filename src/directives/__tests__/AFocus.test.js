import {
  defineComponent,
  h,
  nextTick,
  ref,
  withDirectives,
} from "vue";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import AFocus from "../AFocus";

const wrappers = [];

const mountWith = (render, state = {}) => {
  const wrapper = mount(defineComponent({
    name: "TestHost",
    setup() {
      return () => render(state);
    },
  }), { attachTo: document.body });
  wrappers.push(wrapper);
  return wrapper;
};

const input = (value, modifiers) => withDirectives(h("input", { value: "text" }), [[AFocus, value, undefined, modifiers || {}]]);

describe("AFocus", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
    vi.useRealTimers();
  });

  it("focuses the element after the mount", () => {
    mountWith(() => input());
    expect(document.activeElement).not.toBe(document.querySelector("input"));
    vi.runAllTimers();
    expect(document.activeElement).toBe(document.querySelector("input"));
  });

  it("false does not focus", () => {
    mountWith(() => input(false));
    vi.runAllTimers();
    expect(document.activeElement).toBe(document.body);
  });

  it("{ enabled: false } does not focus", () => {
    mountWith(() => input({ enabled: false }));
    vi.runAllTimers();
    expect(document.activeElement).toBe(document.body);
  });

  it("focuses the first focusable descendant of a wrapper", () => {
    mountWith(() => withDirectives(h("div", [h("span", "x"), h("input", { class: "a" }), h("input", { class: "b" })]), [[AFocus]]));
    vi.runAllTimers();
    expect(document.activeElement.className).toBe("a");
  });

  it("skips disabled and hidden fields", () => {
    mountWith(() => withDirectives(h("div", [h("input", { disabled: true }), h("input", { type: "hidden" }), h("button", "ok")]), [[AFocus]]));
    vi.runAllTimers();
    expect(document.activeElement.tagName).toBe("BUTTON");
  });

  it("selector: focuses the matching descendant", () => {
    mountWith(() => withDirectives(h("div", [h("input", { class: "a" }), h("input", { class: "b" })]), [[AFocus, { selector: ".b" }]]));
    vi.runAllTimers();
    expect(document.activeElement.className).toBe("b");
  });

  it("a string value is a selector", () => {
    mountWith(() => withDirectives(h("div", [h("input", { class: "a" }), h("input", { class: "b" })]), [[AFocus, ".b"]]));
    vi.runAllTimers();
    expect(document.activeElement.className).toBe("b");
  });

  it("select: the text of the field is selected (option and modifier)", () => {
    const wrapper = mountWith(() => h("div", [input({ select: true })]));
    vi.runAllTimers();
    const EL = wrapper.element.querySelector("input");
    expect([EL.selectionStart, EL.selectionEnd]).toEqual([0, 4]);

    const wrapper2 = mountWith(() => h("div", [input(undefined, { select: true })]));
    vi.runAllTimers();
    const EL2 = wrapper2.element.querySelector("input");
    expect([EL2.selectionStart, EL2.selectionEnd]).toEqual([0, 4]);
  });

  it("preventScroll is passed to focus", () => {
    const spy = vi.spyOn(HTMLElement.prototype, "focus");
    mountWith(() => input({ preventScroll: true }));
    vi.runAllTimers();
    expect(spy).toHaveBeenCalledWith({ preventScroll: true });
    spy.mockRestore();
  });

  it("delay postpones the focus", () => {
    mountWith(() => input({ delay: 200 }));
    vi.advanceTimersByTime(100);
    expect(document.activeElement).toBe(document.body);
    vi.advanceTimersByTime(100);
    expect(document.activeElement).toBe(document.querySelector("input"));
  });

  it("focuses again when the value changes from false to true", async() => {
    const enabled = ref(false);
    mountWith(() => input(enabled.value));
    vi.runAllTimers();
    expect(document.activeElement).toBe(document.body);
    enabled.value = true;
    await nextTick();
    vi.runAllTimers();
    expect(document.activeElement).toBe(document.querySelector("input"));
  });

  it("does not steal the focus at an unrelated update", async() => {
    const text = ref("a");
    mountWith(() => h("div", [withDirectives(h("input", { class: "a" }), [[AFocus]]), h("input", { class: "b", title: text.value })]));
    vi.runAllTimers();
    document.querySelector(".b").focus();
    text.value = "b";
    await nextTick();
    vi.runAllTimers();
    expect(document.activeElement.className).toBe("b");
  });

  it("switching off cancels a pending focus", async() => {
    const enabled = ref(true);
    mountWith(() => input({ enabled: enabled.value, delay: 100 }));
    enabled.value = false;
    await nextTick();
    vi.runAllTimers();
    expect(document.activeElement).toBe(document.body);
  });

  it("unmount cancels a pending focus and does not throw", () => {
    const wrapper = mountWith(() => input({ delay: 100 }));
    wrapper.unmount();
    expect(() => vi.runAllTimers()).not.toThrow();
    expect(document.activeElement).toBe(document.body);
  });

  it("an element without a focusable target does nothing", () => {
    mountWith(() => withDirectives(h("div", "text"), [[AFocus]]));
    expect(() => vi.runAllTimers()).not.toThrow();
    expect(document.activeElement).toBe(document.body);
  });
});
