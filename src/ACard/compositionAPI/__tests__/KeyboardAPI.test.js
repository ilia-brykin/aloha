import {
  reactive,
  ref,
} from "vue";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import KeyboardAPI from "../KeyboardAPI";

const setupKeyboard = ({ props: overrides = {}, role = "button", tabindex = "0", blocked = false } = {}) => {
  const props = reactive({ tag: "div", href: undefined, to: undefined, ...overrides });
  const isBlocked = ref(blocked);
  const api = KeyboardAPI(props, { isBlocked });
  const root = document.createElement(props.tag);
  const click = vi.fn();
  if (role !== null) {
    root.setAttribute("role", role);
  }
  if (tabindex !== null) {
    root.setAttribute("tabindex", tabindex);
  }
  root.addEventListener("click", click);
  root.addEventListener("keydown", api.onKeydown);
  root.addEventListener("keyup", api.onKeyup);
  root.addEventListener("blur", api.onBlur);
  return { ...api, click, isBlocked, props, root };
};

const dispatchKey = (target, type, key, options = {}) => {
  const event = new KeyboardEvent(type, { key, bubbles: true, cancelable: true, ...options });
  target.dispatchEvent(event);
  return event;
};

describe("ACard KeyboardAPI", () => {
  it("activates on Enter keydown, preventing default without repeating or activating on keyup", () => {
    const { click, root } = setupKeyboard();

    const first = dispatchKey(root, "keydown", "Enter");
    const repeat = dispatchKey(root, "keydown", "Enter", { repeat: true });
    const release = dispatchKey(root, "keyup", "Enter");

    expect(click).toHaveBeenCalledOnce();
    expect(first.defaultPrevented).toBe(true);
    expect(repeat.defaultPrevented).toBe(true);
    expect(release.defaultPrevented).toBe(false);
  });

  it("prevents Space scrolling and activates once on release after a press", () => {
    const { click, root } = setupKeyboard();
    const press = dispatchKey(root, "keydown", " ");
    const repeat = dispatchKey(root, "keydown", " ", { repeat: true });

    expect(press.defaultPrevented).toBe(true);
    expect(repeat.defaultPrevented).toBe(true);
    expect(click).not.toHaveBeenCalled();

    const release = dispatchKey(root, "keyup", " ");
    expect(release.defaultPrevented).toBe(true);
    expect(click).toHaveBeenCalledOnce();
    const extraRelease = dispatchKey(root, "keyup", " ");
    expect(extraRelease.defaultPrevented).toBe(false);
    expect(click).toHaveBeenCalledOnce();
  });

  it("clears a pending Space press when focus is lost", () => {
    const { click, root } = setupKeyboard();
    dispatchKey(root, "keydown", " ");
    root.dispatchEvent(new FocusEvent("blur"));
    dispatchKey(root, "keyup", " ");
    expect(click).not.toHaveBeenCalled();

    dispatchKey(root, "keydown", " ");
    dispatchKey(root, "keyup", " ");
    expect(click).toHaveBeenCalledOnce();
  });

  it("cancels a pending Space activation when blocked and allows later input after unblocking", () => {
    const { click, isBlocked, root } = setupKeyboard();
    dispatchKey(root, "keydown", " ");
    isBlocked.value = true;
    dispatchKey(root, "keyup", " ");
    expect(click).not.toHaveBeenCalled();

    isBlocked.value = false;
    dispatchKey(root, "keyup", " ");
    expect(click).not.toHaveBeenCalled();
    dispatchKey(root, "keydown", "Enter");
    expect(click).toHaveBeenCalledOnce();
  });

  it("uses Enter but leaves Space untouched for role=link", () => {
    const { click, root } = setupKeyboard({ role: "link" });
    dispatchKey(root, "keydown", "Enter");
    expect(click).toHaveBeenCalledOnce();

    const press = dispatchKey(root, "keydown", " ");
    const release = dispatchKey(root, "keyup", " ");
    expect(press.defaultPrevented).toBe(false);
    expect(release.defaultPrevented).toBe(false);
    expect(click).toHaveBeenCalledOnce();
  });

  it.each([
    { name: "href link", props: { href: "/projects" } },
    { name: "router link", props: { to: "/projects" } },
    { name: "route object", props: { to: { name: "Projects" } } },
    { name: "native button", props: { tag: "button" } },
    { name: "blocked card", blocked: true },
    { name: "missing tabindex", tabindex: null },
    { name: "missing role", role: null },
    { name: "noninteractive role", role: "group" },
  ])("does not synthesize keyboard clicks for $name", options => {
    const { click, root } = setupKeyboard(options);
    const events = [
      dispatchKey(root, "keydown", "Enter"),
      dispatchKey(root, "keyup", "Enter"),
      dispatchKey(root, "keydown", " "),
      dispatchKey(root, "keyup", " "),
    ];

    expect(click).not.toHaveBeenCalled();
    expect(events.every(event => !event.defaultPrevented)).toBe(true);
  });

  it("does not intercept keys from nested controls", () => {
    const { click, root } = setupKeyboard();
    const child = document.createElement("input");
    root.appendChild(child);
    const enter = dispatchKey(child, "keydown", "Enter");
    const space = dispatchKey(child, "keydown", " ");
    dispatchKey(child, "keyup", " ");

    expect(click).not.toHaveBeenCalled();
    expect(enter.defaultPrevented).toBe(false);
    expect(space.defaultPrevented).toBe(false);
  });

  it.each(["Tab", "Escape", "ArrowDown"])("does not intercept %s", key => {
    const { click, root } = setupKeyboard();
    const press = dispatchKey(root, "keydown", key);
    const release = dispatchKey(root, "keyup", key);

    expect(click).not.toHaveBeenCalled();
    expect(press.defaultPrevented).toBe(false);
    expect(release.defaultPrevented).toBe(false);
  });

  it("rereads reactive link props after setup", () => {
    const { click, props, root } = setupKeyboard();
    props.href = "/projects";
    dispatchKey(root, "keydown", "Enter");
    expect(click).not.toHaveBeenCalled();

    props.href = undefined;
    dispatchKey(root, "keydown", "Enter");
    expect(click).toHaveBeenCalledOnce();
  });

  it("keeps pending Space state isolated between API instances", () => {
    const first = setupKeyboard();
    const second = setupKeyboard();
    dispatchKey(first.root, "keydown", " ");
    dispatchKey(second.root, "keyup", " ");
    expect(second.click).not.toHaveBeenCalled();

    dispatchKey(first.root, "keyup", " ");
    expect(first.click).toHaveBeenCalledOnce();
  });
});
