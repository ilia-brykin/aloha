import {
  onBeforeUnmount,
  onMounted,
  ref,
  toRef,
} from "vue";

import {
  startFloatingPosition,
} from "../../../compositionAPI/AFloatingAPI";

/**
 * The popover lies at the clicked event and moves with it (scrolling, resizing).
 */
export default function PositionAPI(props, {
  onReferenceHidden = () => {},
} = {}) {
  const anchor = toRef(props, "anchor");

  const popoverRef = ref(undefined);
  const position = ref({ left: "0px", top: "0px" });
  let cleanup;

  onMounted(() => {
    cleanup = startFloatingPosition({
      getFloating: () => popoverRef.value,
      getOptions: () => ({
        floatingFlip: { use: true },
        floatingOffset: 6,
        floatingShift: { use: true, padding: 8 },
        placement: "bottom-start",
      }),
      getReference: () => (anchor.value?.isConnected ? anchor.value : undefined),
      // the event is scrolled out of the view (e.g. in the scroll of the week): close the popover
      isCloseByReferenceHidden: () => true,
      onPositioned: ({ x, y }) => {
        position.value = { left: `${ x }px`, top: `${ y }px` };
      },
      onReferenceHidden: () => onReferenceHidden(),
    });
  });

  onBeforeUnmount(() => {
    cleanup?.();
  });

  return {
    popoverRef,
    position,
  };
}
