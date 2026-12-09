import {
  computed,
  ref,
  toRef,
  watch,
} from "vue";

import {
  isEqual,
  isFunction,
  map,
} from "lodash-es";

export default function RowsAPI(props, {
  currentMultipleActions = ref(undefined),
  dataSorted = computed(() => []),
  isMultipleActionsActive = ref(undefined),
  limit = ref(0),
  offset = ref(0),
  onDataChange = () => {},
  setEmptySelectedRowsIndexes = () => {},
  usePaginationLocal = computed(() => false),
}) {
  const clearSelectedRowsOnDataChange = toRef(props, "clearSelectedRowsOnDataChange");
  const isVirtual = toRef(props, "isVirtual");
  const pagination = toRef(props, "pagination");
  const rowsCountRenderPerTick = toRef(props, "rowsCountRenderPerTick");

  const prevDataPaginated = ref([]);
  const rowsLocal = ref([]);
  let firstLoad = true;
  let rowsLocalIndex = 0;
  let rowsLocalInterval = undefined;

  const dataFiltered = computed(() => {
    if (isMultipleActionsActive.value && isFunction(currentMultipleActions.value?.isRowHiddenCallback)) {
      return dataSorted.value.filter((row, rowIndex) => {
        return !currentMultipleActions.value.isRowHiddenCallback({ row, rowIndex });
      });
    }
    return dataSorted.value;
  });

  const dataPaginated = computed(() => {
    if (limit.value && !pagination.value.isOutside && usePaginationLocal.value) {
      const INDEX_START = offset.value;
      const INDEX_END = INDEX_START + limit.value;
      return dataFiltered.value.slice(INDEX_START, INDEX_END);
    }
    return dataFiltered.value;
  });

  const rowsLocalAll = computed(() => {
    return dataPaginated.value;
  });

  const rowsLocalLength = computed(() => {
    return rowsLocalAll.value.length;
  });

  const hasRows = computed(() => {
    return !!rowsLocalLength.value;
  });

  const addRowsPartToRowsLocal = () => {
    const INDEX_START = rowsLocalIndex * rowsCountRenderPerTick.value;
    const INDEX_END = INDEX_START + rowsCountRenderPerTick.value;
    map(dataPaginated.value.slice(INDEX_START, INDEX_END), item => rowsLocal.value.push(item));
    rowsLocalIndex++;
  };

  const addAllRowsToRowsLocal = () => {
    rowsLocalInterval = setInterval(() => {
      if (rowsLocalIndex * rowsCountRenderPerTick.value >= dataPaginated.value.length) {
        clearInterval(rowsLocalInterval);
      } else {
        addRowsPartToRowsLocal();
      }
    });
  };

  const stopRenderRows = () => {
    clearInterval(rowsLocalInterval);
  };

  const updateRow = ({ row, rowIndex }) => {
    if (rowIndex > rowsLocal.value.length - 1) {
      return;
    }
    rowsLocal.value[rowIndex] = row;
  };

  const addRow = ({ row }) => {
    rowsLocal.value.unshift(row);
  };

  const deleteRow = ({ index }) => {
    rowsLocal.value.splice(index, 1);
  };

  watch(dataPaginated, newValue => {
    if (isVirtual.value) {
      // a huge list: no deep comparison and no copy, the rows are rendered by the virtual scrolling
      if (newValue === prevDataPaginated.value) {
        return;
      }
      const OLD_ROWS = prevDataPaginated.value;
      prevDataPaginated.value = newValue;
      if (!firstLoad) {
        if (clearSelectedRowsOnDataChange.value) {
          setEmptySelectedRowsIndexes();
        }
        onDataChange({ oldRows: OLD_ROWS, newRows: newValue });
      }
      firstLoad = false;
      stopRenderRows();
      rowsLocal.value = newValue;
      return;
    }
    if (isEqual(newValue, prevDataPaginated.value)) {
      return;
    }
    const OLD_ROWS = prevDataPaginated.value;
    prevDataPaginated.value = [...newValue];
    if (!firstLoad) {
      if (clearSelectedRowsOnDataChange.value) {
        setEmptySelectedRowsIndexes();
      }
      onDataChange({ oldRows: OLD_ROWS, newRows: newValue });
    }
    firstLoad = false;

    rowsLocal.value = [];
    rowsLocalIndex = 0;
    stopRenderRows();
    if (rowsCountRenderPerTick.value > 0) {
      addRowsPartToRowsLocal();
      addAllRowsToRowsLocal();
    } else {
      rowsLocal.value = dataPaginated.value;
    }
  }, {
    immediate: true,
    deep: !isVirtual.value,
  });

  return {
    addRow,
    dataFiltered,
    deleteRow,
    hasRows,
    rowsLocal,
    rowsLocalAll,
    rowsLocalLength,
    stopRenderRows,
    updateRow,
  };
}
