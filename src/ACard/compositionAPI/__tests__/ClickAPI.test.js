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

import ClickAPI from "../ClickAPI";

const setupClick = (content = "<p><span>Content</span></p>") => {
  const props = reactive({ headerText: "Projects" });
  const emit = vi.fn();
  const isBlocked = ref(false);
  const blockInteraction = vi.fn();
  const api = ClickAPI(props, { emit }, { blockInteraction, isBlocked });
  const root = document.createElement("div");
  root.className = "a_card";
  root.innerHTML = content;
  root.addEventListener("click", api.onClickCapture, true);
  root.addEventListener("click", api.onClick);
  return { ...api, blockInteraction, emit, isBlocked, props, root };
};

const dispatchClick = target => {
  const event = new MouseEvent("click", { bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
};

describe("ACard ClickAPI", () => {
  it("emits once for noninteractive content with the same props and native event", () => {
    const { emit, props, root } = setupClick();
    const event = dispatchClick(root.querySelector("span"));

    expect(emit).toHaveBeenCalledExactlyOnceWith("click", { props, $event: event });
    expect(emit.mock.calls[0][1].props).toBe(props);
    expect(emit.mock.calls[0][1].$event).toBe(event);
  });

  it("allows activation of the root itself when it has button semantics", () => {
    const { emit, root } = setupClick();
    root.setAttribute("role", "button");
    root.setAttribute("tabindex", "0");

    dispatchClick(root);

    expect(emit).toHaveBeenCalledOnce();
  });

  it("handles a text-node event target", () => {
    const { emit, root } = setupClick("<p>Text content</p>");
    const event = dispatchClick(root.querySelector("p").firstChild);

    expect(emit).toHaveBeenCalledOnce();
    expect(emit.mock.calls[0][1].$event).toBe(event);
  });

  it.each([
    "<button><span>Button</span></button>",
    "<a><span>Other link</span></a>",
    "<input>",
    "<select><option>Option</option></select>",
    "<textarea></textarea>",
    "<label><span>Label</span><input></label>",
    "<details><summary><span>Summary</span></summary></details>",
    "<div role='button'><span>Custom button</span></div>",
    "<div role='link'><span>Custom link</span></div>",
    "<div tabindex='-1'><span>Focusable content</span></div>",
    "<div contenteditable='true'><span>Editor</span></div>",
  ])("leaves interactive content independent: %s", content => {
    const { emit, root } = setupClick(content);
    const target = root.querySelector("span, input, select, textarea");
    const controlClick = vi.fn();
    target.addEventListener("click", controlClick);

    dispatchClick(target);

    expect(emit).not.toHaveBeenCalled();
    expect(controlClick).toHaveBeenCalledOnce();
  });

  it.each([
    "<div class='a_card'><p><span>Nested content</span></p></div>",
    "<div class='a_card'><a class='a_card__link'><span>Nested link</span></a></div>",
  ])("does not activate the outer card from a nested card: %s", content => {
    const { emit, root } = setupClick(content);

    dispatchClick(root.querySelector("span"));

    expect(emit).not.toHaveBeenCalled();
  });

  it("emits a covering-link click during capture, before navigation, without a second bubble emission", () => {
    const { blockInteraction, emit, props, root } = setupClick("<a class='a_card__link'><span>Open</span></a>");
    const navigate = vi.fn();
    const order = [];
    blockInteraction.mockImplementation(() => order.push("guard"));
    emit.mockImplementation((name, { $event }) => {
      order.push("emit");
      $event.preventDefault();
    });
    root.querySelector("a").addEventListener("click", event => {
      order.push("link");
      if (!event.defaultPrevented) {
        navigate();
      }
    });

    const event = dispatchClick(root.querySelector("span"));

    expect(order).toEqual(["guard", "emit", "link"]);
    expect(blockInteraction).toHaveBeenCalledWith(event);
    expect(emit).toHaveBeenCalledExactlyOnceWith("click", { props, $event: event });
    expect(navigate).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(true);
  });

  it("observes the injected blocked state on every click", () => {
    const { blockInteraction, emit, isBlocked, root } = setupClick("<a class='a_card__link'>Open</a>");
    isBlocked.value = true;
    dispatchClick(root.querySelector("a"));
    expect(emit).not.toHaveBeenCalled();
    expect(blockInteraction).toHaveBeenCalledOnce();

    isBlocked.value = false;
    dispatchClick(root.querySelector("a"));
    expect(emit).toHaveBeenCalledOnce();
    expect(blockInteraction).toHaveBeenCalledTimes(2);
  });
});
