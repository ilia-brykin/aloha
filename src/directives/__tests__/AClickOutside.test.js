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

import AClickOutside from "../AClickOutside";

const wrappers = [];
const mountWith = render => {
  const wrapper = mount(defineComponent({
    name: "TestHost",
    setup() {
      return () => render();
    },
  }), { attachTo: document.body });
  wrappers.push(wrapper);
  return wrapper;
};
const dispatch = (element, type = "click") => element.dispatchEvent(new Event(type, { bubbles: true, composed: true }));

// the listener starts after the current event
const ready = () => vi.advanceTimersByTime(1);

const panel = (value, children = [h("span", { class: "child" })]) => h("div", [
  withDirectives(h("div", { class: "panel" }, children), [[AClickOutside, value]]),
  h("button", { class: "outside" }),
  h("button", { class: "other" }),
]);

describe("AClickOutside", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
    vi.useRealTimers();
  });

  it("calls the function by a click outside with event and element", () => {
    const handler = vi.fn();
    mountWith(() => panel(handler));
    ready();
    dispatch(document.querySelector(".outside"));
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][0].type).toBe("click");
    expect(handler.mock.calls[0][1]).toBe(document.querySelector(".panel"));
  });

  it("not by a click on the element or on its child", () => {
    const handler = vi.fn();
    mountWith(() => panel(handler));
    ready();
    dispatch(document.querySelector(".panel"));
    dispatch(document.querySelector(".child"));
    expect(handler).not.toHaveBeenCalled();
  });

  it("an object with handler works the same", () => {
    const handler = vi.fn();
    mountWith(() => panel({ handler }));
    ready();
    dispatch(document.body);
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("the click that creates the element is not outside", () => {
    const handler = vi.fn();
    mountWith(() => panel(handler));
    dispatch(document.querySelector(".outside"));
    expect(handler).not.toHaveBeenCalled();
    ready();
    dispatch(document.querySelector(".outside"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("enabled: false is ignored and true works again (value is read at the click)", async() => {
    const handler = vi.fn();
    const enabled = ref(false);
    mountWith(() => panel({ handler, enabled: enabled.value }));
    ready();
    dispatch(document.querySelector(".outside"));
    expect(handler).not.toHaveBeenCalled();
    enabled.value = true;
    await nextTick();
    dispatch(document.querySelector(".outside"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("exclude: a selector", () => {
    const handler = vi.fn();
    mountWith(() => panel({ handler, exclude: [".other"] }));
    ready();
    dispatch(document.querySelector(".other"));
    expect(handler).not.toHaveBeenCalled();
    dispatch(document.querySelector(".outside"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("exclude: an element, a ref and a component instance", () => {
    const handler = vi.fn();
    mountWith(() => panel({
      handler,
      exclude: [
        document.querySelector(".outside"),
        ref(document.querySelector(".other")),
        { $el: document.body.firstChild },
      ],
    }));
    ready();
    dispatch(document.querySelector(".outside"));
    dispatch(document.querySelector(".other"));
    expect(handler).not.toHaveBeenCalled();
  });

  it("exclude: a single value (not an array) works", () => {
    const handler = vi.fn();
    mountWith(() => panel({ handler, exclude: ".other" }));
    ready();
    dispatch(document.querySelector(".other"));
    expect(handler).not.toHaveBeenCalled();
  });

  it("a target removed from the DOM by the click inside is still inside", () => {
    const handler = vi.fn();
    mountWith(() => panel(handler));
    ready();
    const CHILD = document.querySelector(".child");
    CHILD.addEventListener("click", () => CHILD.remove());
    dispatch(CHILD);
    expect(handler).not.toHaveBeenCalled();
  });

  it("with touch: touchstart works and the click after it is not counted twice", () => {
    Object.defineProperty(document, "ontouchend", { value: null, configurable: true });
    const handler = vi.fn();
    mountWith(() => panel(handler));
    ready();
    dispatch(document.querySelector(".outside"), "touchstart");
    dispatch(document.querySelector(".outside"));
    expect(handler).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1000);
    dispatch(document.querySelector(".outside"));
    expect(handler).toHaveBeenCalledTimes(2);
    delete document.ontouchend;
  });

  it("without a handler nothing is thrown", () => {
    mountWith(() => panel(undefined));
    ready();
    expect(() => dispatch(document.querySelector(".outside"))).not.toThrow();
  });

  it("the listener is removed at the unmount", () => {
    const handler = vi.fn();
    const wrapper = mountWith(() => panel(handler));
    ready();
    wrapper.unmount();
    dispatch(document.body);
    expect(handler).not.toHaveBeenCalled();
  });

  it("an unmount before the start cancels the listener", () => {
    const handler = vi.fn();
    const wrapper = mountWith(() => panel(handler));
    wrapper.unmount();
    ready();
    dispatch(document.body);
    expect(handler).not.toHaveBeenCalled();
  });

  it("two elements do not disturb each other", () => {
    const first = vi.fn();
    const second = vi.fn();
    mountWith(() => h("div", [
      withDirectives(h("div", { class: "a" }), [[AClickOutside, first]]),
      withDirectives(h("div", { class: "b" }), [[AClickOutside, second]]),
    ]));
    ready();
    dispatch(document.querySelector(".a"));
    expect([first.mock.calls.length, second.mock.calls.length]).toEqual([0, 1]);
  });
});
