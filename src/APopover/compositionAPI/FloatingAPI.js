import {
  computed,
  ref,
} from "vue";

import AFloatingAPI from "../../compositionAPI/AFloatingAPI";

/**
 * The popover at the button with floating-ui: flip (or autoPlacement for "auto…"), shift and the arrow.
 */
export default function FloatingAPI(props, {
  arrowRef = ref(undefined),
  getButtonElement = () => undefined,
  isSheet = computed(() => false),
  onReferenceHidden = () => {},
  popoverRef = ref(undefined),
}) {
  const {
    placementCurrent,
    startFloating: startFloatingPosition,
    stopFloating,
  } = AFloatingAPI(props, {}, {
    arrowRef,
    floatingRef: popoverRef,
    getReference: getButtonElement,
    onReferenceHidden: () => onReferenceHidden(),
  });

  const startFloating = () => {
    stopFloating();
    if (!getButtonElement() || !popoverRef.value) {
      return;
    }
    // bottom sheet: the CSS places it at the bottom of the window
    if (isSheet.value) {
      Object.assign(popoverRef.value.style, { left: "", top: "" });
      return;
    }
    startFloatingPosition();
  };

  return {
    placementCurrent,
    startFloating,
    stopFloating,
  };
}
