import {
  computed,
  inject,
  ref,
  toRef,
} from "vue";

const CLASS_DRAG = "a_table__drag_element";

export default function DragAndDropChildAPI(props, { emit }, {
  classOverString = "",
  inDropdown = false,
}) {
  const column = toRef(props, "column");
  const columnIndex = toRef(props, "columnIndex");
  const columnIndexDraggable = toRef(props, "columnIndexDraggable");

  const isLoadingOptions = inject("isLoadingOptions");
  const isColumnsDnd = inject("isColumnsDnd");

  const root = ref(null);

  const classOver = computed(() => {
    if (columnIndexDraggable.value > columnIndex.value) {
      return classOverString;
    }
    return `${ classOverString }_right`;
  });

  // The target of the event is not always an element (e.g. a text node): then the element of the component.
  const getElement = $event => {
    return $event.target?.classList ? $event.target : root.value;
  };

  const dragstart = $event => {
    const ELEMENT = getElement($event);
    ELEMENT?.classList?.add(CLASS_DRAG);
    if (inDropdown) {
      const HEIGHT = ELEMENT?.offsetHeight || 30;
      ELEMENT?.parentElement?.style.setProperty("--a_table_draggable_li_height", `${ HEIGHT }px`);
    }
    if ($event.dataTransfer) {
      $event.dataTransfer.effectAllowed = "move";
    }
    emit("dragstartParent", {
      columnIndex: columnIndex.value,
    });
  };

  const dragend = $event => {
    const ELEMENT = getElement($event);
    ELEMENT?.classList?.remove(classOver.value);
    ELEMENT?.classList?.remove(CLASS_DRAG);
    emit("dragendParent");
  };

  const dragenter = () => {
    if (root.value && root.value.classList) {
      root.value.classList.add(classOver.value);
    }
    emit("dragenterParent", {
      columnIndex: columnIndex.value,
    });
  };

  const dragover = $event => {
    if ($event.preventDefault) {
      $event.preventDefault();
    }
    return false;
  };

  const dragleave = () => {
    if (root.value && root.value.classList) {
      root.value.classList.remove(classOver.value);
    }
    emit("dragleaveParent", {
      columnIndex: columnIndex.value,
    });
  };

  const isLocked = computed(() => {
    return !!column.value.locked;
  });

  const attributesForRoot = computed(() => {
    const ATTRIBUTES = {
      ref: "root",
    };
    if (!isLocked.value && isColumnsDnd.value) {
      ATTRIBUTES.draggable = !isLoadingOptions.value;
      ATTRIBUTES.onDragstart = dragstart;
      ATTRIBUTES.onDragend = dragend;
      ATTRIBUTES.onDragenter = dragenter;
      ATTRIBUTES.onDragover = dragover;
      ATTRIBUTES.onDragleave = dragleave;
    }
    return ATTRIBUTES;
  });

  return {
    attributesForRoot,
    isLocked,
    root,
  };
}
