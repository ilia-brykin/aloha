import {
  onUnmounted,
  ref,
  toRef,
} from "vue";

import AFloatingAPI from "../../../compositionAPI/AFloatingAPI";

export default function PopoverAPI(props, {
  calendarRef = ref(undefined),
  focusByCloseRef = ref(undefined),
  inputRef = ref(undefined),
}) {
  const disabled = toRef(props, "disabled");

  const popupVisible = ref(undefined);

  const {
    isFloatingStarted,
    startFloating,
    stopFloating,
  } = AFloatingAPI(props, {}, {
    floatingRef: calendarRef,
    getReference: () => inputRef.value,
    onReferenceHidden: ({ isFocusInside }) => {
      closePopover();
      // the focus back to the field, without a scroll of the page to it
      if (isFocusInside) {
        focusByCloseRef.value?.focus?.({ preventScroll: true });
      }
    },
  });

  const setEventCloseClick = () => {
    document.addEventListener("click", onClickEvent);
  };

  const destroyEventCloseClick = () => {
    document.removeEventListener("click", onClickEvent);
  };

  const openPopoverWithFloatingUi = () => {
    if (!isFloatingStarted() &&
      !disabled.value &&
      inputRef.value &&
      calendarRef.value) {
      startFloating();

      setTimeout(() => {
        // the calendar can be closed in these 300ms (e.g. by Enter in the field)
        if (isFloatingStarted()) {
          setEventCloseClick();
        }
      }, 300);
    }
  };

  const setCloseFocus = () => {
    focusByCloseRef.value &&
    focusByCloseRef.value.focus &&
    focusByCloseRef.value.focus();
  };

  const destroyPopover = () => {
    stopFloating();
  };

  function closePopover(isSetFocusByClose) {
    destroyEventCloseClick();
    destroyPopover();
    popupVisible.value = false;
    if (isSetFocusByClose) {
      setCloseFocus();
    }
  }

  const initCalendar = () => {
    // this.handleValueChange(this.modelValue);  TODO: prüfen
    popupVisible.value = true;
  };

  function onClickEvent($event) {
    if (!calendarRef.value.contains($event.target)) {
      closePopover();
    }
  }

  onUnmounted(() => {
    destroyPopover();
    destroyEventCloseClick();
  });

  return {
    closePopover,
    destroyPopover,
    initCalendar,
    openPopoverWithFloatingUi,
    popupVisible,
    setCloseFocus,
  };
}
