import {
  computed,
  defineComponent,
  h,
  ref,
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

import AEventOutsideAPI from "../AEventOutsideAPI";

const wrappers = [];

const mountHost = options => {
  let api;
  const wrapper = mount(defineComponent({
    name: "AEventOutsideHost",
    setup() {
      api = AEventOutsideAPI(options);
      return () => h("div");
    },
  }), { attachTo: document.body });
  wrappers.push(wrapper);
  return { api, wrapper };
};

const createElements = () => {
  const INSIDE = document.createElement("div");
  const CHILD = document.createElement("span");
  INSIDE.appendChild(CHILD);
  const OTHER = document.createElement("div");
  const OUTSIDE = document.createElement("div");
  document.body.append(INSIDE, OTHER, OUTSIDE);
  return { INSIDE, CHILD, OTHER, OUTSIDE };
};

// Makes "ontouchend" in document true or false (in jsdom it lives on a prototype) and gives back a restore function
const setTouch = hasTouch => {
  let owner = document;
  while (owner && !Object.hasOwn(owner, "ontouchend")) {
    owner = Object.getPrototypeOf(owner);
  }
  const DESCRIPTOR = owner ? Object.getOwnPropertyDescriptor(owner, "ontouchend") : undefined;
  if (hasTouch && !owner) {
    Object.defineProperty(document, "ontouchend", { value: null, configurable: true });
  } else if (!hasTouch && owner) {
    delete owner.ontouchend;
  }
  return {
    restore: () => {
      if (hasTouch && !owner) {
        delete document.ontouchend;
      } else if (!hasTouch && owner) {
        Object.defineProperty(owner, "ontouchend", DESCRIPTOR);
      }
    },
  };
};
const click = element => element.dispatchEvent(new Event("click", { bubbles: true }));

describe("AEventOutsideAPI", () => {
  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
  });

  it("calls the callback by a click outside", () => {
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    click(OUTSIDE);
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
  });

  it("does not call the callback by a click on the element or on its child", () => {
    const { INSIDE, CHILD } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    click(INSIDE);
    click(CHILD);
    expect(clickOutsideCallback).not.toHaveBeenCalled();
  });

  it("several elements: a click in any of them is inside", () => {
    const { INSIDE, OTHER, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE, OTHER]), clickOutsideCallback });
    api.setEventClickOutside();
    click(OTHER);
    click(INSIDE);
    expect(clickOutsideCallback).not.toHaveBeenCalled();
    click(OUTSIDE);
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
  });

  it("does nothing before setEventClickOutside", () => {
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    click(OUTSIDE);
    expect(clickOutsideCallback).not.toHaveBeenCalled();
  });

  it("destroyEventClickOutside removes the listener", () => {
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    api.destroyEventClickOutside();
    click(OUTSIDE);
    expect(clickOutsideCallback).not.toHaveBeenCalled();
  });

  it("the listener is removed when the component is unmounted", () => {
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api, wrapper } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    wrapper.unmount();
    click(OUTSIDE);
    expect(clickOutsideCallback).not.toHaveBeenCalled();
  });

  it("the elements are read at the click (the computed can change)", () => {
    const { INSIDE, OTHER } = createElements();
    const elements = ref([INSIDE]);
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => elements.value), clickOutsideCallback });
    api.setEventClickOutside();
    click(OTHER);
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
    elements.value = [INSIDE, OTHER];
    click(OTHER);
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
  });

  it("without elements every click is outside", () => {
    const { OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ clickOutsideCallback });
    api.setEventClickOutside();
    click(OUTSIDE);
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
  });

  it("without a callback a click does not throw", () => {
    const { INSIDE, OUTSIDE } = createElements();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]) });
    api.setEventClickOutside();
    expect(() => click(OUTSIDE)).not.toThrow();
  });

  it("two instances do not disturb each other", () => {
    const { INSIDE, OTHER, OUTSIDE } = createElements();
    const callbackA = vi.fn();
    const callbackB = vi.fn();
    const A = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback: callbackA });
    const B = mountHost({ $elements: computed(() => [OTHER]), clickOutsideCallback: callbackB });
    A.api.setEventClickOutside();
    B.api.setEventClickOutside();
    click(INSIDE);
    expect([callbackA.mock.calls.length, callbackB.mock.calls.length]).toEqual([0, 1]);
    B.api.destroyEventClickOutside();
    click(OUTSIDE);
    expect([callbackA.mock.calls.length, callbackB.mock.calls.length]).toEqual([1, 1]);
  });

  it("ignores elements that are not rendered yet (undefined)", () => {
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [undefined, INSIDE, null]), clickOutsideCallback });
    api.setEventClickOutside();
    expect(() => click(OUTSIDE)).not.toThrow();
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
    click(INSIDE);
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
  });

  it("with touch the mouse click still works (laptop with a touch screen)", () => {
    const owner = setTouch(true);
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    OUTSIDE.dispatchEvent(new Event("click", { bubbles: true }));
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
    owner.restore();
  });

  it("with touch touchstart works and the click after it is not counted twice", () => {
    const owner = setTouch(true);
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    OUTSIDE.dispatchEvent(new Event("touchstart", { bubbles: true }));
    OUTSIDE.dispatchEvent(new Event("click", { bubbles: true }));
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
    owner.restore();
  });

  it("without touch touchstart is not observed", () => {
    const owner = setTouch(false);
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    OUTSIDE.dispatchEvent(new Event("touchstart", { bubbles: true }));
    expect(clickOutsideCallback).not.toHaveBeenCalled();
    OUTSIDE.dispatchEvent(new Event("click", { bubbles: true }));
    expect(clickOutsideCallback).toHaveBeenCalledTimes(1);
    owner.restore();
  });

  it("destroyEventClickOutside removes both listeners", () => {
    const owner = setTouch(true);
    const { INSIDE, OUTSIDE } = createElements();
    const clickOutsideCallback = vi.fn();
    const { api } = mountHost({ $elements: computed(() => [INSIDE]), clickOutsideCallback });
    api.setEventClickOutside();
    api.destroyEventClickOutside();
    OUTSIDE.dispatchEvent(new Event("touchstart", { bubbles: true }));
    OUTSIDE.dispatchEvent(new Event("click", { bubbles: true }));
    expect(clickOutsideCallback).not.toHaveBeenCalled();
    owner.restore();
  });
});
