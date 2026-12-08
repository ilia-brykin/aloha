import {
  computed,
  inject,
  toRef,
} from "vue";

import {
  get,
  isFunction,
} from "lodash-es";

export default function CheckboxAPI(props, { emit }) {
  const areAllRowsSelected = toRef(props, "areAllRowsSelected");
  const isFooter = toRef(props, "isFooter");
  const level = toRef(props, "level");
  const row = toRef(props, "row");
  const rowIndex = toRef(props, "rowIndex");
  const selectedRowsIndexes = toRef(props, "selectedRowsIndexes");

  const currentMultipleActions = inject("currentMultipleActions");
  const isMultipleActionsActive = inject("isMultipleActionsActive");

  // The selection is kept by the index of the top-level rows: child rows of a tree cannot be selected
  const isTopLevelRow = computed(() => {
    return level.value === 1;
  });

  const isCheckboxVisible = computed(() => {
    return isTopLevelRow.value && !isFooter.value;
  });

  const isRowSelected = computed(() => {
    if (!isTopLevelRow.value) {
      return false;
    }
    return !!selectedRowsIndexes.value[rowIndex.value] || areAllRowsSelected.value;
  });

  const isCheckboxDisabled = computed(() => {
    if (isMultipleActionsActive.value) {
      if (isFunction(get(currentMultipleActions.value, "isHiddenCallback"))) {
        return currentMultipleActions.value.isHiddenCallback({
          row: row.value,
          rowIndex: rowIndex.value,
        });
      }
      if (areAllRowsSelected.value) {
        return true;
      }
    }
    return false;
  });

  const labelCheckbox = computed(() => {
    return isRowSelected.value ?
      "_A_TABLE_DESELECT_THIS_ROW_" :
      "_A_TABLE_SELECT_THIS_ROW_";
  });

  const toggleCheckbox = () => {
    if (isCheckboxDisabled.value) {
      return;
    }
    emit("setSelectedRowsIndexes", { rowIndex: rowIndex.value });
  };

  return {
    isCheckboxDisabled,
    isCheckboxVisible,
    isRowSelected,
    labelCheckbox,
    toggleCheckbox,
  };
}
