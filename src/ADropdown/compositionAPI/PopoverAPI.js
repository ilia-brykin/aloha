import {
  ref,
} from "vue";

import AFloatingAPI from "../../compositionAPI/AFloatingAPI";

export default function PopoverAPI(props, {
  dropdownButtonRef = ref(undefined),
  dropdownRef = ref(undefined),
  onReferenceHidden = () => {},
}) {
  const {
    isFloatingStarted,
    startFloating,
    stopFloating,
  } = AFloatingAPI(props, {}, {
    floatingRef: dropdownRef,
    getReference: () => dropdownButtonRef.value?.$el,
    onReferenceHidden,
  });

  const startPopper = () => {
    if (!isFloatingStarted()) {
      startFloating();
    }
  };

  return {
    destroyPopover: stopFloating,
    startPopper,
  };
}
