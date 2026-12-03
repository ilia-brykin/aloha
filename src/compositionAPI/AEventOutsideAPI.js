import {
  computed,
  onBeforeUnmount,
} from "vue";

import {
  forEach,
} from "lodash-es";

/*
 * A device can have touch and a mouse at the same time (e.g. a laptop with a touch screen),
 * therefore the click is always observed and touchstart is added on devices with touch.
 */
const SYNTHETIC_CLICK_DELAY = 600;

export default function AEventOutsideAPI({
  $elements = computed(() => []),
  clickOutsideCallback = () => {},
}) {
  const eventNames = "ontouchend" in document ? ["touchstart", "click"] : ["click"];
  let lastTouchTime = 0;

  const clickOutsideEvent = $event => {
    if ($event.type === "touchstart") {
      lastTouchTime = Date.now();
    } else if (Date.now() - lastTouchTime < SYNTHETIC_CLICK_DELAY) {
      // the click that the browser makes after a touch: the touch was already handled
      return;
    }
    // here I check that click was outside the el and his children
    let isClickInside = false;
    forEach($elements.value, $element => {
      // the element can be not rendered yet (undefined)
      if ($element && ($element === $event.target || $element.contains($event.target))) {
        // and if it did, call method provided in attribute value
        isClickInside = true;
        return false;
      }
    });
    if (!isClickInside) {
      clickOutsideCallback();
    }
  };

  const setEventClickOutside = () => {
    eventNames.forEach(eventName => document.addEventListener(eventName, clickOutsideEvent));
  };

  const destroyEventClickOutside = () => {
    eventNames.forEach(eventName => document.removeEventListener(eventName, clickOutsideEvent));
  };

  onBeforeUnmount(() => destroyEventClickOutside());

  return {
    setEventClickOutside,
    destroyEventClickOutside,
  };
}
