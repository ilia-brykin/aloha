import {
  isNil,
  isPlainObject,
} from "lodash-es";

const STATES = new WeakMap();
const TIMERS = new WeakMap();

/*
 * value:
 *   true | false                      - scroll when the value becomes true
 *   { enabled, behavior, block, inline, offset, delay }
 * modifiers: .smooth
 */
function getOptions(value, modifiers = {}) {
  const OPTIONS = isPlainObject(value) ? value : { enabled: isNil(value) ? true : !!value };
  return {
    behavior: OPTIONS.behavior ?? (modifiers.smooth ? "smooth" : "auto"),
    block: OPTIONS.block ?? "nearest",
    delay: OPTIONS.delay ?? 0,
    enabled: OPTIONS.enabled ?? true,
    inline: OPTIONS.inline ?? "nearest",
    offset: OPTIONS.offset ?? 0,
  };
}

function isReducedMotion() {
  return typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scroll(el, options) {
  if (typeof el.scrollIntoView !== "function") {
    return;
  }
  const OLD_MARGIN = el.style.scrollMarginBlockStart;
  if (options.offset) {
    el.style.scrollMarginBlockStart = `${ options.offset }px`;
  }
  el.scrollIntoView({
    behavior: isReducedMotion() ? "auto" : options.behavior,
    block: options.block,
    inline: options.inline,
  });
  if (options.offset) {
    el.style.scrollMarginBlockStart = OLD_MARGIN;
  }
}

function run(el, options) {
  clearTimeout(TIMERS.get(el));
  if (options.delay > 0) {
    TIMERS.set(el, setTimeout(() => scroll(el, options), options.delay));
    return;
  }
  scroll(el, options);
}

export default {
  mounted(el, binding) {
    const OPTIONS = getOptions(binding.value, binding.modifiers);
    STATES.set(el, OPTIONS.enabled);
    if (OPTIONS.enabled) {
      run(el, OPTIONS);
    }
  },
  updated(el, binding) {
    const OPTIONS = getOptions(binding.value, binding.modifiers);
    const WAS_ENABLED = STATES.get(el);
    STATES.set(el, OPTIONS.enabled);
    if (OPTIONS.enabled && !WAS_ENABLED) {
      run(el, OPTIONS);
    }
  },
  beforeUnmount(el) {
    clearTimeout(TIMERS.get(el));
    TIMERS.delete(el);
    STATES.delete(el);
  },
};
