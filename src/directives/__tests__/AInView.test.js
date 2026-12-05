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

import AInView from "../AInView";

let observers = [];
class IntersectionObserverMock {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.observe = vi.fn();
    this.disconnect = vi.fn();
    observers.push(this);
  }
}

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
const box = (value, modifiers) => withDirectives(h("div"), [[AInView, value, "", modifiers]]);

describe("AInView", () => {
  beforeEach(() => {
    observers = [];
    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("observes the element with default options", () => {
    const wrapper = mountWith(() => box(() => {}));
    expect(observers).toHaveLength(1);
    expect(observers[0].observe).toHaveBeenCalledWith(wrapper.element);
    expect(observers[0].options).toEqual({ root: null, rootMargin: "0px", threshold: 0 });
  });

  it("calls the function with isIntersecting, ratio, entry and el", () => {
    const handler = vi.fn();
    const wrapper = mountWith(() => box(handler));
    const ENTRY = { isIntersecting: true, intersectionRatio: 0.5 };
    observers[0].callback([ENTRY]);
    expect(handler).toHaveBeenCalledWith({ isIntersecting: true, ratio: 0.5, entry: ENTRY, el: wrapper.element });
  });

  it("is called on enter and on leave", () => {
    const handler = vi.fn();
    mountWith(() => box({ handler }));
    observers[0].callback([{ isIntersecting: true, intersectionRatio: 1 }]);
    observers[0].callback([{ isIntersecting: false, intersectionRatio: 0 }]);
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it("once: disconnects after the first enter, not after a leave", () => {
    const handler = vi.fn();
    mountWith(() => box({ handler, once: true }));
    observers[0].callback([{ isIntersecting: false, intersectionRatio: 0 }]);
    expect(observers[0].disconnect).not.toHaveBeenCalled();
    observers[0].callback([{ isIntersecting: true, intersectionRatio: 1 }]);
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
  });

  it("the modifier .once works", () => {
    mountWith(() => box(() => {}, { once: true }));
    observers[0].callback([{ isIntersecting: true, intersectionRatio: 1 }]);
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
  });

  it("threshold and rootMargin are passed", () => {
    mountWith(() => box({ handler: () => {}, threshold: [0, 1], rootMargin: "10px" }));
    expect(observers[0].options).toMatchObject({ threshold: [0, 1], rootMargin: "10px" });
  });

  it("a new function does not create a new observer, a new threshold does", async() => {
    const value = ref({ handler: () => {}, threshold: 0 });
    mountWith(() => box(value.value));
    value.value = { handler: () => {}, threshold: 0 };
    await nextTick();
    expect(observers).toHaveLength(1);
    value.value = { handler: () => {}, threshold: 1 };
    await nextTick();
    expect(observers).toHaveLength(2);
    expect(observers[0].disconnect).toHaveBeenCalled();
  });

  it("disconnects on unmount", () => {
    const wrapper = mountWith(() => box(() => {}));
    wrapper.unmount();
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
  });

  it("without IntersectionObserver nothing happens", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    expect(() => mountWith(() => box(() => {}))).not.toThrow();
  });
});
