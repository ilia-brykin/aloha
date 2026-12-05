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

import AScrollIntoView from "../AScrollIntoView";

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
const box = (value, modifiers) => withDirectives(h("div"), [[AScrollIntoView, value, "", modifiers]]);

describe("AScrollIntoView", () => {
  let scrollIntoView;

  beforeEach(() => {
    scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
    delete Element.prototype.scrollIntoView;
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("scrolls on mount without a value", () => {
    mountWith(() => box(undefined));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "nearest", inline: "nearest" });
  });

  it("does not scroll when false, scrolls when it becomes true, once", async() => {
    const value = ref(false);
    mountWith(() => box(value.value));
    expect(scrollIntoView).not.toHaveBeenCalled();
    value.value = true;
    await nextTick();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    value.value = { enabled: true, block: "center" };
    await nextTick();
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    value.value = false;
    await nextTick();
    value.value = true;
    await nextTick();
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it("options and the modifier .smooth", () => {
    mountWith(() => box({ block: "center", inline: "start" }, { smooth: true }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "center", inline: "start" });
  });

  it("reduced motion: behavior is auto", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    mountWith(() => box({ behavior: "smooth" }));
    expect(scrollIntoView.mock.calls[0][0].behavior).toBe("auto");
  });

  it("offset sets scroll margin only during the call", () => {
    let marginDuringCall;
    Element.prototype.scrollIntoView = function() {
      marginDuringCall = this.style.scrollMarginBlockStart;
    };
    const wrapper = mountWith(() => box({ offset: 20 }));
    expect(marginDuringCall).toBe("20px");
    expect(wrapper.element.style.scrollMarginBlockStart).toBe("");
  });

  it("delay: scrolls later, unmount cancels", () => {
    vi.useFakeTimers();
    const wrapper = mountWith(() => box({ delay: 100 }));
    expect(scrollIntoView).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    const wrapper2 = mountWith(() => box({ delay: 100 }));
    wrapper2.unmount();
    vi.advanceTimersByTime(200);
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(wrapper.exists()).toBe(true);
  });

  it("an element without scrollIntoView does not throw", () => {
    delete Element.prototype.scrollIntoView;
    expect(() => mountWith(() => box(true))).not.toThrow();
  });
});
