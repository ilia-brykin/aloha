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

import AResize from "../AResize";

let observers = [];
class ResizeObserverMock {
  constructor(callback) {
    this.callback = callback;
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
const box = value => withDirectives(h("div"), [[AResize, value]]);
const entry = (width, height, extra = {}) => ({
  contentBoxSize: [{ inlineSize: width, blockSize: height }],
  contentRect: { width: width + 1, height: height + 1 },
  ...extra,
});

describe("AResize", () => {
  beforeEach(() => {
    observers = [];
    vi.stubGlobal("ResizeObserver", ResizeObserverMock);
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("observes the element with the content box", () => {
    const wrapper = mountWith(() => box(() => {}));
    expect(observers).toHaveLength(1);
    expect(observers[0].observe).toHaveBeenCalledWith(wrapper.element, { box: "content-box" });
  });

  it("calls the function with width, height, entry and el", () => {
    const handler = vi.fn();
    const wrapper = mountWith(() => box(handler));
    const ENTRY = entry(120, 40);
    observers[0].callback([ENTRY]);
    expect(handler).toHaveBeenCalledWith({ width: 120, height: 40, entry: ENTRY, el: wrapper.element });
  });

  it("an object with handler works the same", () => {
    const handler = vi.fn();
    mountWith(() => box({ handler }));
    observers[0].callback([entry(1, 2)]);
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("uses the last entry of a batch", () => {
    const handler = vi.fn();
    mountWith(() => box(handler));
    observers[0].callback([entry(1, 1), entry(5, 6)]);
    expect(handler.mock.calls[0][0]).toMatchObject({ width: 5, height: 6 });
  });

  it("border-box: borderBoxSize is used", () => {
    const handler = vi.fn();
    const wrapper = mountWith(() => box({ handler, box: "border-box" }));
    expect(observers[0].observe).toHaveBeenCalledWith(wrapper.element, { box: "border-box" });
    observers[0].callback([entry(10, 10, { borderBoxSize: [{ inlineSize: 30, blockSize: 20 }] })]);
    expect(handler.mock.calls[0][0]).toMatchObject({ width: 30, height: 20 });
  });

  it("an old browser: borderBoxSize/contentBoxSize as an object or contentRect", () => {
    const handler = vi.fn();
    mountWith(() => box(handler));
    observers[0].callback([{ contentBoxSize: { inlineSize: 7, blockSize: 8 }, contentRect: { width: 0, height: 0 } }]);
    observers[0].callback([{ contentRect: { width: 3, height: 4 } }]);
    expect(handler.mock.calls[0][0]).toMatchObject({ width: 7, height: 8 });
    expect(handler.mock.calls[1][0]).toMatchObject({ width: 3, height: 4 });
  });

  it("immediate: false skips the first call", () => {
    const handler = vi.fn();
    mountWith(() => box({ handler, immediate: false }));
    observers[0].callback([entry(1, 1)]);
    expect(handler).not.toHaveBeenCalled();
    observers[0].callback([entry(2, 2)]);
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("a new handler replaces the old one without a new observer", async() => {
    const first = vi.fn();
    const second = vi.fn();
    const current = ref(first);
    mountWith(() => h("div", [box(current.value)]));
    current.value = second;
    await nextTick();
    expect(observers).toHaveLength(1);
    observers[0].callback([entry(1, 1)]);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("another box makes a new observer and disconnects the old one", async() => {
    const boxType = ref("content-box");
    mountWith(() => h("div", [box({ handler: () => {}, box: boxType.value })]));
    boxType.value = "border-box";
    await nextTick();
    expect(observers).toHaveLength(2);
    expect(observers[0].disconnect).toHaveBeenCalled();
    expect(observers[1].observe.mock.calls[0][1]).toEqual({ box: "border-box" });
  });

  it("disconnects at the unmount", () => {
    const wrapper = mountWith(() => box(() => {}));
    wrapper.unmount();
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
  });

  it("no handler: nothing is thrown", () => {
    mountWith(() => box(undefined));
    expect(() => observers[0].callback([entry(1, 1)])).not.toThrow();
  });

  it("without ResizeObserver nothing is thrown", () => {
    vi.stubGlobal("ResizeObserver", undefined);
    const wrapper = mountWith(() => box(() => {}));
    expect(observers).toHaveLength(0);
    expect(() => wrapper.unmount()).not.toThrow();
  });
});
