import {
  ref,
  toRef,
} from "vue";

import AFloatingAPI from "../../compositionAPI/AFloatingAPI";
import EventBus from "../../utils/EventBus";

export default function PopperAPI(props) {
  const timeClose = toRef(props, "timeClose");

  const componentRef = ref(undefined);
  const isTitleVisible = ref(false);
  const timerTitleClose = ref(undefined);
  const titleArrowRef = ref(undefined);
  const titleRef = ref(undefined);

  // the element itself (componentRef), not a lookup by id that is cached and gets old after a new render
  const getElement = () => {
    return componentRef.value?.$el || componentRef.value;
  };

  const {
    isFloatingStarted,
    startFloating,
    stopFloating,
  } = AFloatingAPI(props, {}, {
    arrowRef: titleArrowRef,
    floatingRef: titleRef,
    getReference: getElement,
    onReferenceHidden: () => closeTitle(),
  });

  // WCAG 1.4.13: Escape closes only the tooltip, not also e.g. the modal around it (capture phase, stopPropagation)
  const pressEscapeButton = $event => {
    if ($event.key === "Escape" && isTitleVisible.value) {
      $event.stopPropagation();
      closeTitle();
    }
  };

  const setListenerForPressEscapeButton = () => {
    document.addEventListener("keydown", pressEscapeButton, true);
  };

  const removeListenerForPressEscapeButton = () => {
    document.removeEventListener("keydown", pressEscapeButton, true);
  };

  const setEventBusCloseTitle = () => {
    EventBus.$on("closeHtmlTitle", closeTitle);
  };

  const destroyEventBusCloseTitle = () => {
    EventBus.$off("closeHtmlTitle", closeTitle);
  };

  const destroyPopper = () => {
    stopFloating();
  };

  const closeTitleWithTimer = () => {
    timerTitleClose.value = setTimeout(() => {
      closeTitle();
    }, timeClose.value);
  };

  const showTitle = () => {
    if (isTitleVisible.value) {
      clearTimeout(timerTitleClose.value);
      return;
    }
    isTitleVisible.value = true;
  };

  const startPopper = () => {
    if (isFloatingStarted() ||
      !getElement() ||
      !titleRef.value) {
      return;
    }
    startFloating();
    EventBus.$emit("closeHtmlTitle");
    setEventBusCloseTitle();
    setListenerForPressEscapeButton();
  };

  const mouseEnterTooltip = () => {
    clearTimeout(timerTitleClose.value);
  };

  const mouseLeaveTooltip = () => {
    closeTitleWithTimer();
  };

  function closeTitle() {
    clearTimeout(timerTitleClose.value);
    destroyPopper();
    destroyEventBusCloseTitle();
    removeListenerForPressEscapeButton();
    isTitleVisible.value = false;
  }

  return {
    closeTitle,
    closeTitleWithTimer,
    componentRef,
    isTitleVisible,
    mouseEnterTooltip,
    mouseLeaveTooltip,
    showTitle,
    startPopper,
    titleArrowRef,
    titleRef,
  };
}
