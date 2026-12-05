import {
  defineComponent,
  h,
  nextTick,
  ref,
  withDirectives,
} from "vue";
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import ATrapFocus from "../ATrapFocus";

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
const trap = (value, children) => withDirectives(h("div", { id: "trap" }, children), [[ATrapFocus, value]]);
const buttons = () => [
  h("button", { id: "first" }, "1"),
  h("button", { id: "hidden", style: "display: none" }, "x"),
  h("button", { id: "disabled", disabled: true }, "d"),
  h("button", { id: "middle" }, "2"),
  h("button", { id: "last" }, "3"),
];
const tab = (shiftKey = false) => {
  const EVENT = new KeyboardEvent("keydown", { key: "Tab", shiftKey, bubbles: true, cancelable: true });
  document.activeElement.dispatchEvent(EVENT);
  return EVENT;
};
const activeId = () => document.activeElement?.id;

describe("ATrapFocus", () => {
  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
    vi.useRealTimers();
  });

  it("focuses the first focusable element at the start", () => {
    mountWith(() => trap(undefined, buttons()));
    expect(activeId()).toBe("first");
  });

  it("does nothing when false", () => {
    mountWith(() => trap(false, buttons()));
    expect(activeId()).not.toBe("first");
  });

  it("initialFocus: a selector, false", () => {
    mountWith(() => trap("#middle", buttons()));
    expect(activeId()).toBe("middle");
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    mountWith(() => trap({ initialFocus: false }, buttons()));
    expect(activeId()).toBe("");
  });

  it("Tab on the last element goes to the first, Shift+Tab on the first goes to the last", () => {
    mountWith(() => trap(true, buttons()));
    document.getElementById("last").focus();
    expect(tab().defaultPrevented).toBe(true);
    expect(activeId()).toBe("first");
    expect(tab(true).defaultPrevented).toBe(true);
    expect(activeId()).toBe("last");
  });

  it("Tab in the middle is left to the browser", () => {
    mountWith(() => trap(true, buttons()));
    document.getElementById("middle").focus();
    expect(tab().defaultPrevented).toBe(false);
    expect(tab(true).defaultPrevented).toBe(false);
  });

  it("hidden and disabled elements are skipped", () => {
    mountWith(() => trap(true, buttons()));
    document.getElementById("last").focus();
    tab();
    tab(true);
    expect(activeId()).toBe("last");
  });

  it("without focusable elements the container gets the focus", () => {
    mountWith(() => trap(true, [h("p", "text")]));
    expect(activeId()).toBe("trap");
    expect(tab().defaultPrevented).toBe(true);
    expect(activeId()).toBe("trap");
  });

  it("a Tab from outside moves into the container", () => {
    mountWith(() => h("div", [h("button", { id: "outside" }), trap({ initialFocus: false }, buttons())]));
    document.getElementById("outside").focus();
    document.getElementById("trap").dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true }));
    expect(activeId()).toBe("first");
  });

  it("restores the focus when the trap is off", async() => {
    const enabled = ref(false);
    mountWith(() => h("div", [h("button", { id: "opener" }), trap(enabled.value, buttons())]));
    document.getElementById("opener").focus();
    enabled.value = true;
    await nextTick();
    expect(activeId()).toBe("first");
    enabled.value = false;
    await nextTick();
    expect(activeId()).toBe("opener");
  });

  it("restoreFocus: false keeps the focus", async() => {
    const enabled = ref(true);
    mountWith(() => h("div", [h("button", { id: "opener" }), trap({ enabled: enabled.value, restoreFocus: false }, buttons())]));
    expect(activeId()).toBe("first");
    enabled.value = false;
    await nextTick();
    expect(activeId()).toBe("first");
  });

  it("restores the focus on unmount and removes the key listener", () => {
    const OPENER = document.createElement("button");
    OPENER.id = "opener";
    document.body.appendChild(OPENER);
    OPENER.focus();
    const wrapper = mountWith(() => trap(true, buttons()));
    const TRAP = wrapper.element;
    expect(activeId()).toBe("first");
    wrapper.unmount();
    expect(activeId()).toBe("opener");
    document.body.appendChild(TRAP);
    document.getElementById("last").focus();
    const EVENT = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
    TRAP.dispatchEvent(EVENT);
    expect(EVENT.defaultPrevented).toBe(false);
  });

  it("delay: the focus is set later", () => {
    vi.useFakeTimers();
    mountWith(() => trap({ delay: 50 }, buttons()));
    expect(activeId()).not.toBe("first");
    vi.advanceTimersByTime(50);
    expect(activeId()).toBe("first");
  });
});
