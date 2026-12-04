import {
  computed,
  toRef,
} from "vue";

export default function ConfirmAPI(props, {
  applyInput = () => true,
  changeModel = () => {},
  closePopover = () => {},
  valueLocal = computed(() => ""),
}) {
  const modelUndefined = toRef(props, "modelUndefined");

  const confirmColor = () => {
    if (!applyInput()) {
      return;
    }
    changeModel({
      model: valueLocal.value,
    });
    closePopover({ isFocusToggle: true });
  };

  const clearColor = () => {
    changeModel({
      model: modelUndefined.value,
      triggerDetails: "clear",
    });
    closePopover({ isFocusToggle: true });
  };

  /*
   * A click on a button of the footer first takes the focus from the field (mousedown), the field applies
   * the value and removes its error, the layout shifts and the mouse is released beside the button:
   * there is no click. So the focus stays in the field, the value is applied by confirmColor.
   */
  const onFooterMousedown = $event => {
    $event.preventDefault();
  };

  return {
    clearColor,
    confirmColor,
    onFooterMousedown,
  };
}
