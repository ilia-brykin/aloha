import {
  isDev,
} from "../../utils/isDev";
import {
  get,
  isFunction,
  isNil,
} from "lodash-es";

export function getModelColumnsVisibleDefault(columns) {
  const MODEL_COLUMNS_VISIBLE = {};
  columns.forEach(column => {
    MODEL_COLUMNS_VISIBLE[column.id] = !column.hide;
  });
  return MODEL_COLUMNS_VISIBLE;
}

export function getModelColumnsOrderingDefault(columns) {
  return columns.map(column => column.id);
}

function isTargetTags({ element, tagsName, classStop }) {
  if (element && element.tagName) {
    if (tagsName.indexOf(element.tagName) !== -1) {
      return true;
    }
    if (element.classList.contains(classStop)) {
      return false;
    }
    if (element.parentElement) {
      return isTargetTags({ element: element.parentElement, tagsName, classStop });
    }
  }
  return false;
}
export function isClickTags({ $event, classStop = "", tagsName = [] } = {}) {
  if ($event && $event.target) {
    return isTargetTags({ element: $event.target, tagsName, classStop });
  }
  return false;
}

export function isColumnVisibleFromModel({ column, modelColumnsVisibleLocal }) {
  if (column.isRender === false) {
    return false;
  }

  if (column.id in modelColumnsVisibleLocal) {
    return !!modelColumnsVisibleLocal[column.id];
  }
  return !column.hide;
}

export function isColumnVisibleWithoutModel({ column }) {
  if (column.isRender === false) {
    return false;
  }

  return !column.hide;
}

function isColumnVisibleFromScroll({ columnIndex, indexFirstScrollInvisibleColumn }) {
  if (isNil(indexFirstScrollInvisibleColumn)) {
    return true;
  }
  return columnIndex < indexFirstScrollInvisibleColumn;
}

export function isColumnVisible({ column, columnIndex, modelIsTableWithoutScroll, modelColumnsVisibleLocal, indexFirstScrollInvisibleColumn }) {
  if (modelIsTableWithoutScroll) {
    return isColumnVisibleFromModel({
      column,
      modelColumnsVisibleLocal,
    }) && isColumnVisibleFromScroll({
      columnIndex,
      indexFirstScrollInvisibleColumn,
    });
  }
  return isColumnVisibleFromModel({
    column,
    modelColumnsVisibleLocal,
  });
}

export function getPreviewRightId({ tableId }) {
  return `${ tableId }_preview_right`;
}

export function getMultiplePanelId({ tableId }) {
  return `${ tableId }_multiple_panel`;
}

export function getMultipleButtonId({ tableId }) {
  return `${ tableId }_btn_multiple`;
}

export function getTableLabelId({ tableId }) {
  return `${ tableId }_header_label`;
}

export function getRowIdOrIndex({ row, rowIndex, keyId }) {
  if (keyId) {
    return get(row, keyId);
  }

  return rowIndex;
}

let isPreviewSlotWarned = false;

/**
 * The prop `preview` is set, but the slot `preview` is missing: a mistake of the developer, a hint only in the console.
 */
export function warnPreviewSlotMissing() {
  if (isPreviewSlotWarned || !isDev()) {
    return;
  }
  isPreviewSlotWarned = true;
  console.warn("ATable: the prop `preview` is set, but the slot `preview` is missing.");
}

export function isRowActionVisible({ rowAction, row, rowIndex }) {
  if (rowAction.isHidden) {
    return false;
  }

  if (isFunction(rowAction.isHiddenCallback)) {
    return !rowAction.isHiddenCallback({
      row,
      rowIndex,
    });
  }

  return true;
}
