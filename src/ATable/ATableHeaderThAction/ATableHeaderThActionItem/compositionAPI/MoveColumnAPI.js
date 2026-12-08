import {
  computed,
  inject,
  toRef,
} from "vue";

import {
  setFocusToElement,
} from "../../../../utils/utilsDOM";

export default function MoveColumnAPI(props) {
  const columnIndex = toRef(props, "columnIndex");

  const changeColumnsOrdering = inject("changeColumnsOrdering");
  const columnsOrdered = inject("columnsOrdered");
  const tableId = inject("tableId");

  const getArrowButtonId = ({ columnIndex, iconKey }) => {
    return `${ tableId.value }_${ iconKey }_${ columnIndex }`;
  };

  // At the first or last position the arrow in the same direction is not rendered: the focus goes to the other arrow
  const setFocusToArrowButton = ({ columnIndex, iconKey, iconKeyFallback }) => {
    if (window.isScrollDisabled) { // for autotests
      return;
    }
    setTimeout(() => {
      const ELEMENT = document.getElementById(getArrowButtonId({ columnIndex, iconKey })) ||
        document.getElementById(getArrowButtonId({ columnIndex, iconKey: iconKeyFallback }));
      setFocusToElement({ element: ELEMENT });
    });
  };

  const moveColumnUp = ({ $event }) => {
    $event.stopPropagation();
    const columnIndexOver = columnIndex.value - 1;
    changeColumnsOrdering({
      columnIndexDraggable: columnIndex.value,
      columnIndexOver: columnIndexOver,
    });
    setFocusToArrowButton({
      columnIndex: columnIndexOver,
      iconKey: "up",
      iconKeyFallback: "down",
    });
  };

  const moveColumnDown = ({ $event }) => {
    $event.stopPropagation();
    const columnIndexOver = columnIndex.value + 1;
    changeColumnsOrdering({
      columnIndexDraggable: columnIndex.value,
      columnIndexOver: columnIndexOver,
    });
    setFocusToArrowButton({
      columnIndex: columnIndexOver,
      iconKey: "down",
      iconKeyFallback: "up",
    });
  };

  const idButtonArrowUp = computed(() => {
    return getArrowButtonId({
      columnIndex: columnIndex.value,
      iconKey: "up",
    });
  });

  const idButtonArrowDown = computed(() => {
    return getArrowButtonId({
      columnIndex: columnIndex.value,
      iconKey: "down",
    });
  });

  const isButtonArrowUpVisible = computed(() => {
    return columnIndex.value !== 0 && !columnsOrdered.value[columnIndex.value - 1].locked;
  });

  const isButtonArrowDownVisible = computed(() => {
    return columnsOrdered.value.length - 1 !== columnIndex.value &&
      !columnsOrdered.value[columnIndex.value + 1].locked;
  });

  return {
    idButtonArrowDown,
    idButtonArrowUp,
    isButtonArrowDownVisible,
    isButtonArrowUpVisible,
    moveColumnDown,
    moveColumnUp,
  };
}
