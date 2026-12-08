import {
  onMounted,
  ref,
  toRef,
} from "vue";

import AFloatingAPI from "../../../compositionAPI/AFloatingAPI";

/**
 * A popup in the container in body (in-body): placed under the field with floating-ui,
 * so it is not cut by a parent with overflow: hidden. Without in-body the CSS places it.
 */
export default function FloatingAPI(props, {
  floatingRef = ref(undefined),
  onReferenceHidden = () => {},
}) {
  const getReference = toRef(props, "getReference");
  const inBody = toRef(props, "inBody");

  const {
    startFloating,
  } = AFloatingAPI(props, {}, {
    floatingRef,
    getReference: () => getReference.value?.(),
    onReferenceHidden: () => onReferenceHidden(),
  });

  onMounted(() => {
    if (!inBody.value) {
      return;
    }
    startFloating();
  });
}
