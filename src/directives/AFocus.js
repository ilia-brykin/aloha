import {
  isFunction,
  isNil,
  isPlainObject,
  isString,
} from "lodash-es";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type=\"hidden\"])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex=\"-1\"])",
].join(",");

const TIMERS = new WeakMap();

/*
 * value:
 *   undefined | true | false          - on / off
 *   "css selector"                    - focus the first matching descendant
 *   { enabled, selector, select, preventScroll, delay }
 * modifiers: .select
 */
function getOptions(value, modifiers = {}) {
  const OPTIONS = isPlainObject(value)
? value :
    isString(value)
? { selector: value } :
      { enabled: isNil(value) ? true : !!value };
  return {
    delay: OPTIONS.delay ?? 0,
    enabled: OPTIONS.enabled ?? true,
    preventScroll: OPTIONS.preventScroll ?? false,
    select: OPTIONS.select ?? !!modifiers.select,
    selector: OPTIONS.selector,
  };
}

function findTarget(el, selector) {
  if (selector) {
    return el.querySelector(selector);
  }
  if (el.matches(FOCUSABLE)) {
    return el;
  }
  return el.querySelector(FOCUSABLE);
}

function focusElement(el, options) {
  const TARGET = findTarget(el, options.selector);
  if (!TARGET || !TARGET.isConnected) {
    return;
  }
  TARGET.focus({ preventScroll: options.preventScroll });
  if (options.select && isFunction(TARGET.select)) {
    TARGET.select();
  }
}

function cancel(el) {
  clearTimeout(TIMERS.get(el));
  TIMERS.delete(el);
}

function schedule(el, options) {
  cancel(el);
  if (!options.enabled) {
    return;
  }
  // the timeout lets the children be rendered
  TIMERS.set(el, setTimeout(() => {
    TIMERS.delete(el);
    focusElement(el, options);
  }, options.delay));
}

export default {
  mounted(el, binding) {
    schedule(el, getOptions(binding.value, binding.modifiers));
  },
  updated(el, binding) {
    const NEW = getOptions(binding.value, binding.modifiers);
    const OLD = getOptions(binding.oldValue, binding.modifiers);
    // focus again only when the directive is switched on
    if (NEW.enabled && !OLD.enabled) {
      schedule(el, NEW);
    } else if (!NEW.enabled) {
      cancel(el);
    }
  },
  beforeUnmount(el) {
    cancel(el);
  },
};
