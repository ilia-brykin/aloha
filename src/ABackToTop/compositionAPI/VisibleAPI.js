import {
  onBeforeUnmount,
  onMounted,
  ref,
  toRef,
  watch,
} from "vue";

import {
  resolveElement,
} from "../../AScrollMenu/utils/utils";

import {
  isBrowser,
} from "../../utils/isBrowser";

export default function VisibleAPI(props, { emit }) {
  const offset = toRef(props, "offset");
  const scrollContainer = toRef(props, "scrollContainer");

  const isVisible = ref(false);

  let target;
  let frame;

  const getScrollTop = () => {
    if (!target || target === globalThis.window) {
      return globalThis.scrollY || document.documentElement.scrollTop || 0;
    }
    return target.scrollTop;
  };

  const update = () => {
    frame = undefined;
    const VALUE = getScrollTop() > offset.value;
    if (VALUE !== isVisible.value) {
      isVisible.value = VALUE;
      emit("change", VALUE);
    }
  };

  const schedule = () => {
    if (frame !== undefined) {
      return;
    }
    frame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(update) : setTimeout(update, 16);
  };

  const unbind = () => {
    target?.removeEventListener("scroll", schedule);
    if (frame !== undefined) {
      typeof cancelAnimationFrame === "function" ? cancelAnimationFrame(frame) : clearTimeout(frame);
      frame = undefined;
    }
    target = undefined;
  };

  const bind = () => {
    unbind();
    if (!isBrowser()) {
      return;
    }
    target = resolveElement(scrollContainer.value, globalThis.window);
    target.addEventListener("scroll", schedule, { passive: true });
    update();
  };

  onMounted(bind);
  onBeforeUnmount(unbind);
  watch(scrollContainer, bind);
  watch(offset, update);

  const getTarget = () => target;

  return {
    getTarget,
    isVisible,
  };
}
