import {
  unref,
} from "vue";

import {
  castArray,
  isFunction,
  isString,
} from "lodash-es";

// The browser makes a click after a touch: the touch was already handled
const SYNTHETIC_CLICK_DELAY = 600;
const STATES = new WeakMap();

/*
 * value:
 *   function(event, el)
 *   { handler, enabled, exclude }
 * exclude: elements, refs, component instances or css selectors, a click in them is a click inside
 */
function getOptions(value) {
  return {
    enabled: value?.enabled ?? true,
    exclude: castArray(value?.exclude ?? []),
    handler: isFunction(value) ? value : value?.handler,
  };
}

function isInside(item, target, path) {
  if (isString(item)) {
    return !!target?.closest?.(item);
  }
  const ELEMENT = unref(item);
  const $EL = ELEMENT?.$el ?? ELEMENT;
  if (!$EL || !isFunction($EL.contains)) {
    return false;
  }
  return $EL === target || $EL.contains(target) || path.includes($EL);
}

function createListener(el, state) {
  let lastTouchTime = 0;
  return $event => {
    if ($event.type === "touchstart") {
      lastTouchTime = Date.now();
    } else if (Date.now() - lastTouchTime < SYNTHETIC_CLICK_DELAY) {
      return;
    }
    const { enabled, exclude, handler } = state.options;
    if (!enabled || !isFunction(handler)) {
      return;
    }
    const TARGET = $event.target;
    // the path is also right when the target was removed from the DOM by the click
    const PATH = isFunction($event.composedPath) ? $event.composedPath() : [];
    if (el === TARGET || el.contains(TARGET) || PATH.includes(el)) {
      return;
    }
    if (exclude.some(item => isInside(item, TARGET, PATH))) {
      return;
    }
    handler($event, el);
  };
}

function bind(el, value) {
  const STATE = {
    eventNames: "ontouchend" in document ? ["touchstart", "click"] : ["click"],
    listener: undefined,
    options: getOptions(value),
    timer: undefined,
  };
  STATE.listener = createListener(el, STATE);
  // The listener starts after the current event: the click that has created the element is not outside
  STATE.timer = setTimeout(() => {
    STATE.timer = undefined;
    STATE.eventNames.forEach(eventName => document.addEventListener(eventName, STATE.listener));
  }, 0);
  STATES.set(el, STATE);
}

function unbind(el) {
  const STATE = STATES.get(el);
  if (!STATE) {
    return;
  }
  clearTimeout(STATE.timer);
  STATE.eventNames.forEach(eventName => document.removeEventListener(eventName, STATE.listener));
  STATES.delete(el);
}

export default {
  mounted(el, binding) {
    bind(el, binding.value);
  },
  updated(el, binding) {
    const STATE = STATES.get(el);
    if (STATE) {
      STATE.options = getOptions(binding.value);
    }
  },
  beforeUnmount(el) {
    unbind(el);
  },
};
