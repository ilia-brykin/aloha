import {
  isFunction,
} from "lodash-es";

const STATES = new WeakMap();

/*
 * value:
 *   function(info)
 *   { handler, box: "content-box" | "border-box" | "device-pixel-content-box", immediate }
 * info: { width, height, entry, el }
 */
function getOptions(value) {
  return {
    box: value?.box ?? "content-box",
    handler: isFunction(value) ? value : value?.handler,
    immediate: value?.immediate ?? true,
  };
}

function getSize(entry, box) {
  const SIZES = box === "border-box"
? entry.borderBoxSize :
    box === "device-pixel-content-box"
? entry.devicePixelContentBoxSize :
      entry.contentBoxSize;
  const SIZE = Array.isArray(SIZES) ? SIZES[0] : SIZES;
  if (SIZE) {
    return {
      width: SIZE.inlineSize,
      height: SIZE.blockSize,
    };
  }
  return {
    width: entry.contentRect.width,
    height: entry.contentRect.height,
  };
}

function observe(el, value) {
  if (typeof ResizeObserver === "undefined") {
    return;
  }
  const OPTIONS = getOptions(value);
  const STATE = {
    options: OPTIONS,
    skipFirst: !OPTIONS.immediate,
    observer: undefined,
  };
  STATE.observer = new ResizeObserver(entries => {
    const ENTRY = entries[entries.length - 1];
    if (!ENTRY) {
      return;
    }
    if (STATE.skipFirst) {
      STATE.skipFirst = false;
      return;
    }
    if (isFunction(STATE.options.handler)) {
      STATE.options.handler({
        ...getSize(ENTRY, STATE.options.box),
        entry: ENTRY,
        el,
      });
    }
  });
  STATE.observer.observe(el, { box: OPTIONS.box });
  STATES.set(el, STATE);
}

function unobserve(el) {
  STATES.get(el)?.observer.disconnect();
  STATES.delete(el);
}

export default {
  mounted(el, binding) {
    observe(el, binding.value);
  },
  updated(el, binding) {
    const STATE = STATES.get(el);
    if (!STATE) {
      return;
    }
    const OPTIONS = getOptions(binding.value);
    if (OPTIONS.box !== STATE.options.box) {
      unobserve(el);
      observe(el, binding.value);
      return;
    }
    // the handler is read at the call: a new function replaces the old one without a new observer
    STATE.options = OPTIONS;
  },
  beforeUnmount(el) {
    unobserve(el);
  },
};
