import {
  toRef,
} from "vue";

import {
  isReducedMotion,
  resolveElement,
} from "../utils/utils";

import {
  isBrowser,
} from "../../utils/isBrowser";

export default function ClickAPI(props, { emit }, {
  getElementByItemId = () => undefined,
  lock = () => {},
}) {
  const isFocusAfterClick = toRef(props, "isFocusAfterClick");
  const isHashUpdate = toRef(props, "isHashUpdate");
  const offset = toRef(props, "offset");
  const scrollBehavior = toRef(props, "scrollBehavior");
  const scrollContainer = toRef(props, "scrollContainer");

  const getBehavior = () => {
    return isReducedMotion() ? "auto" : scrollBehavior.value;
  };

  const scrollToElement = (element, behavior) => {
    const TARGET = resolveElement(scrollContainer.value, globalThis.window);
    const RECT = element.getBoundingClientRect();
    if (TARGET === globalThis.window) {
      const TOP = RECT.top + (globalThis.scrollY || 0) - offset.value;
      globalThis.scrollTo({ top: Math.max(0, TOP), behavior });
      return;
    }
    const TOP = RECT.top - TARGET.getBoundingClientRect().top + TARGET.scrollTop - offset.value;
    TARGET.scrollTo({ top: Math.max(0, TOP), behavior });
  };

  // In the hash mode of the router the hash is the route: no anchors.
  const updateHash = id => {
    if (!isHashUpdate.value || !isBrowser() || globalThis.location.hash.startsWith("#/")) {
      return;
    }
    const URL_NEW = `${ globalThis.location.pathname }${ globalThis.location.search }#${ encodeURIComponent(id) }`;
    globalThis.history.replaceState(globalThis.history.state, "", URL_NEW);
  };

  const scrollTo = (id, { behavior = getBehavior(), isInstant = false } = {}) => {
    const ELEMENT = getElementByItemId(id);
    if (!ELEMENT) {
      return false;
    }
    lock(id);
    scrollToElement(ELEMENT, isInstant ? "auto" : behavior);
    updateHash(id);
    if (isFocusAfterClick.value) {
      if (!ELEMENT.hasAttribute("tabindex")) {
        ELEMENT.setAttribute("tabindex", "-1");
      }
      ELEMENT.focus({ preventScroll: true });
    }
    return true;
  };

  const onClick = ({ item, event }) => {
    emit("click", { item, event });
    if (event.defaultPrevented) {
      return;
    }
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) {
      return;
    }
    event.preventDefault();
    scrollTo(item.id);
  };

  return {
    onClick,
    scrollTo,
  };
}
