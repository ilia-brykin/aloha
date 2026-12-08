import {
  inject,
  ref,
  toRef,
} from "vue";

import AKeysCode from "../../../const/AKeysCode";

export default function FocusAPI(props) {
  const row = toRef(props, "row");
  const rowIndex = toRef(props, "rowIndex");

  const onTogglePreview = inject("onTogglePreview");

  const componentRef = ref(undefined);

  const setFocusToComponent = () => {
    componentRef.value?.focus({ preventScroll: true });

    /*
     * smooth scrolling to element nearest alignment
     * componentRef.value?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth", });
     */
  };

  // The preview is rendered right after its row: the focus goes back to the row, otherwise it is lost on <body>
  const closePreview = () => {
    const ROW_ELEMENT = componentRef.value?.previousElementSibling;
    onTogglePreview({
      row: row.value,
      rowIndex: rowIndex.value,
    });
    ROW_ELEMENT?.focus({ preventScroll: true });
  };

  const onKeydown = $event => {
    if ($event.keyCode === AKeysCode.escape) {
      $event.stopPropagation();
      closePreview();
    }
  };

  return {
    closePreview,
    componentRef,
    onKeydown,
    setFocusToComponent,
  };
}
