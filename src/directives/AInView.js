import {
  isFunction,
} from "lodash-es";

const STATES = new WeakMap();

/*
 * value:
 *   function(info)
 *   { handler, once, threshold, rootMargin, root }
 * modifiers: .once
 * info: { isIntersecting, ratio, entry, el }
 */
function getOptions(value, modifiers = {}) {
  return {
    handler: isFunction(value) ? value : value?.handler,
    once: value?.once ?? !!modifiers.once,
    root: value?.root ?? null,
    rootMargin: value?.rootMargin ?? "0px",
    threshold: value?.threshold ?? 0,
  };
}

function getKey(options) {
  return JSON.stringify([options.threshold, options.rootMargin]);
}

function observe(el, value, modifiers) {
  if (typeof IntersectionObserver === "undefined") {
    return;
  }
  const OPTIONS = getOptions(value, modifiers);
  const STATE = {
    key: getKey(OPTIONS),
    observer: undefined,
    options: OPTIONS,
    root: OPTIONS.root,
  };
  STATE.observer = new IntersectionObserver(entries => {
    const ENTRY = entries[entries.length - 1];
    if (!ENTRY) {
      return;
    }
    if (isFunction(STATE.options.handler)) {
      STATE.options.handler({
        isIntersecting: ENTRY.isIntersecting,
        ratio: ENTRY.intersectionRatio,
        entry: ENTRY,
        el,
      });
    }
    if (STATE.options.once && ENTRY.isIntersecting) {
      unobserve(el);
    }
  }, {
    root: OPTIONS.root,
    rootMargin: OPTIONS.rootMargin,
    threshold: OPTIONS.threshold,
  });
  STATE.observer.observe(el);
  STATES.set(el, STATE);
}

function unobserve(el) {
  STATES.get(el)?.observer.disconnect();
  STATES.delete(el);
}

export default {
  mounted(el, binding) {
    observe(el, binding.value, binding.modifiers);
  },
  updated(el, binding) {
    const STATE = STATES.get(el);
    if (!STATE) {
      return;
    }
    const OPTIONS = getOptions(binding.value, binding.modifiers);
    if (getKey(OPTIONS) !== STATE.key || OPTIONS.root !== STATE.root) {
      unobserve(el);
      observe(el, binding.value, binding.modifiers);
      return;
    }
    // the handler is read at the call: a new function replaces the old one without a new observer
    STATE.options = OPTIONS;
  },
  beforeUnmount(el) {
    unobserve(el);
  },
};
