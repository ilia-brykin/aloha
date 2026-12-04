import {
  onBeforeUnmount,
  onMounted,
  ref,
  toRef,
  watch,
} from "vue";

import {
  resolveElement,
} from "../utils/utils";

import {
  isBrowser,
} from "../../utils/isBrowser";

const LOCK_TIME = 150;
const BOTTOM_THRESHOLD = 2;

export default function ActiveAPI(props, { emit }, {
  getElementByItemId = () => undefined,
  itemsLocal = ref([]),
}) {
  const modelValue = toRef(props, "modelValue");
  const offset = toRef(props, "offset");
  const scrollContainer = toRef(props, "scrollContainer");

  const activeId = ref(modelValue.value);

  let lockedId;
  let lockTimer;
  let frame;
  let target;

  const setActiveId = id => {
    if (activeId.value === id) {
      return;
    }
    activeId.value = id;
    emit("update:modelValue", id);
  };

  const getScrollInfo = () => {
    if (target === globalThis.window || !target) {
      const ROOT = document.documentElement;
      return {
        scrollTop: globalThis.scrollY || ROOT.scrollTop || 0,
        clientHeight: globalThis.innerHeight || ROOT.clientHeight,
        scrollHeight: ROOT.scrollHeight,
        top: 0,
      };
    }
    return {
      scrollTop: target.scrollTop,
      clientHeight: target.clientHeight,
      scrollHeight: target.scrollHeight,
      top: target.getBoundingClientRect().top,
    };
  };

  const calculate = () => {
    frame = undefined;
    const ITEMS = itemsLocal.value;
    if (!ITEMS.length) {
      return;
    }
    if (lockedId) {
      setActiveId(lockedId);
      return;
    }
    const INFO = getScrollInfo();
    if (INFO.scrollHeight > INFO.clientHeight &&
      INFO.scrollTop + INFO.clientHeight >= INFO.scrollHeight - BOTTOM_THRESHOLD) {
      setActiveId(ITEMS[ITEMS.length - 1].id);
      return;
    }
    let id = ITEMS[0].id;
    for (const ITEM of ITEMS) {
      const ELEMENT = getElementByItemId(ITEM.id);
      if (!ELEMENT) {
        continue;
      }
      if (ELEMENT.getBoundingClientRect().top - INFO.top <= offset.value + 1) {
        id = ITEM.id;
      } else {
        break;
      }
    }
    setActiveId(id);
  };

  const schedule = () => {
    if (frame !== undefined) {
      return;
    }
    if (typeof requestAnimationFrame === "function") {
      frame = requestAnimationFrame(calculate);
    } else {
      calculate();
    }
  };

  const unlock = () => {
    lockedId = undefined;
    schedule();
  };

  const onScroll = () => {
    if (lockedId) {
      clearTimeout(lockTimer);
      lockTimer = setTimeout(unlock, LOCK_TIME);
    }
    schedule();
  };

  /**
   * While the page scrolls after a click, the clicked item stays active.
   */
  const lock = id => {
    lockedId = id;
    setActiveId(id);
    clearTimeout(lockTimer);
    lockTimer = setTimeout(unlock, LOCK_TIME * 5);
  };

  const unlisten = () => {
    if (target) {
      target.removeEventListener("scroll", onScroll);
    }
    if (isBrowser()) {
      globalThis.removeEventListener("resize", schedule);
    }
    target = undefined;
  };

  const listen = () => {
    unlisten();
    if (!isBrowser()) {
      return;
    }
    target = resolveElement(scrollContainer.value, globalThis.window);
    target.addEventListener("scroll", onScroll, { passive: true });
    globalThis.addEventListener("resize", schedule);
  };

  onMounted(() => {
    listen();
    calculate();
  });

  onBeforeUnmount(() => {
    unlisten();
    clearTimeout(lockTimer);
    if (frame !== undefined && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(frame);
    }
  });

  watch(modelValue, value => {
    if (value !== activeId.value) {
      activeId.value = value;
    }
  });
  watch(scrollContainer, listen);
  watch(itemsLocal, schedule);
  watch(offset, schedule);

  return {
    activeId,
    lock,
    recalculate: calculate,
  };
}
