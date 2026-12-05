import {
  isNil,
  isPlainObject,
  isString,
} from "lodash-es";

const FOCUSABLE = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type=\"hidden\"])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "summary",
  "audio[controls]",
  "video[controls]",
  "[contenteditable]:not([contenteditable=\"false\"])",
  "[tabindex]",
].join(",");

const STATES = new WeakMap();

/*
 * value:
 *   undefined | true | false          - on / off
 *   "css selector"                    - the element that gets the focus at the start
 *   { enabled, initialFocus, restoreFocus, delay }
 * initialFocus: "css selector" | false (the focus stays where it is) | default: the first focusable element
 * restoreFocus: the focus returns to the previous element when the trap is off (default true)
 */
function getOptions(value) {
  const OPTIONS = isPlainObject(value) ?
    value :
    isString(value) ?
      { initialFocus: value } :
      { enabled: isNil(value) ? true : !!value };
  return {
    delay: OPTIONS.delay ?? 0,
    enabled: OPTIONS.enabled ?? true,
    initialFocus: OPTIONS.initialFocus,
    restoreFocus: OPTIONS.restoreFocus ?? true,
  };
}

function isHidden(el, container) {
  let current = el;
  while (current && current !== container.parentElement) {
    if (current.hidden) {
      return true;
    }
    const STYLE = window.getComputedStyle(current);
    if (STYLE.display === "none" || (current === el && STYLE.visibility === "hidden")) {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}

export function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE))
    .filter(el => el.tabIndex >= 0 && !isHidden(el, container));
}

function focusElement(el) {
  if (el && typeof el.focus === "function") {
    el.focus({ preventScroll: true });
  }
}

function focusContainer(el) {
  if (!el.hasAttribute("tabindex")) {
    el.setAttribute("tabindex", "-1");
    STATES.get(el).hasOwnTabindex = true;
  }
  focusElement(el);
}

function onKeydown(event, el) {
  if (event.key !== "Tab" || event.defaultPrevented) {
    return;
  }
  const ELEMENTS = getFocusableElements(el);
  if (!ELEMENTS.length) {
    event.preventDefault();
    focusContainer(el);
    return;
  }
  const FIRST = ELEMENTS[0];
  const LAST = ELEMENTS[ELEMENTS.length - 1];
  const ACTIVE = document.activeElement;
  if (event.shiftKey) {
    if (ACTIVE === FIRST || ACTIVE === el || !el.contains(ACTIVE)) {
      event.preventDefault();
      focusElement(LAST);
    }
    return;
  }
  if (ACTIVE === LAST || !el.contains(ACTIVE)) {
    event.preventDefault();
    focusElement(FIRST);
  }
}

function setInitialFocus(el, options) {
  if (options.initialFocus === false) {
    return;
  }
  const TARGET = options.initialFocus ?
    el.querySelector(options.initialFocus) :
    getFocusableElements(el)[0];
  if (TARGET) {
    focusElement(TARGET);
  } else {
    focusContainer(el);
  }
}

function activate(el, options) {
  const STATE = {
    handler: event => onKeydown(event, el),
    hasOwnTabindex: false,
    options,
    previous: document.activeElement,
    timer: undefined,
  };
  STATES.set(el, STATE);
  el.addEventListener("keydown", STATE.handler);
  if (options.delay > 0) {
    STATE.timer = setTimeout(() => setInitialFocus(el, options), options.delay);
  } else {
    setInitialFocus(el, options);
  }
}

function deactivate(el) {
  const STATE = STATES.get(el);
  if (!STATE) {
    return;
  }
  clearTimeout(STATE.timer);
  el.removeEventListener("keydown", STATE.handler);
  if (STATE.hasOwnTabindex) {
    el.removeAttribute("tabindex");
  }
  STATES.delete(el);
  if (STATE.options.restoreFocus && STATE.previous && STATE.previous.isConnected) {
    focusElement(STATE.previous);
  }
}

export default {
  mounted(el, binding) {
    const OPTIONS = getOptions(binding.value);
    if (OPTIONS.enabled) {
      activate(el, OPTIONS);
    }
  },
  updated(el, binding) {
    const OPTIONS = getOptions(binding.value);
    const STATE = STATES.get(el);
    if (OPTIONS.enabled && !STATE) {
      activate(el, OPTIONS);
    } else if (!OPTIONS.enabled && STATE) {
      deactivate(el);
    } else if (STATE) {
      STATE.options = OPTIONS;
    }
  },
  beforeUnmount(el) {
    deactivate(el);
  },
};
