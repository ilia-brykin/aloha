import {
  computed,
  inject,
  toRef,
} from "vue";

import {
  getTranslatedText,
} from "../../../ATranslation/compositionAPI/UtilsAPI";

export default function PreviewAPI(props, {
  hasChildren = computed(() => false),
}) {
  const isFooter = toRef(props, "isFooter");
  const isPreviewDownOpen = toRef(props, "isPreviewDownOpen");
  const level = toRef(props, "level");
  const rowIndex = toRef(props, "rowIndex");

  const hasPreview = inject("hasPreview");
  const isPreviewDown = inject("isPreviewDown");
  const previewRightRowIndex = inject("previewRightRowIndex");
  const previewRightRowIndexLast = inject("previewRightRowIndexLast");

  // The preview is opened by the index of the top-level rows: a child row of a tree would open another row
  const hasPreviewLocal = computed(() => {
    return !!(!hasChildren.value && hasPreview.value && !isFooter.value && level.value === 1);
  });

  const isPreviewRightForCurrentRowOpen = computed(() => {
    return rowIndex.value === previewRightRowIndex.value;
  });

  const isPreviewRightForCurrentRowWasOpen = computed(() => {
    return !isPreviewRightForCurrentRowOpen.value &&
      rowIndex.value === previewRightRowIndexLast.value;
  });

  const isPreviewForCurrentRowOpen = computed(() => {
    return isPreviewDown.value ?
      !!isPreviewDownOpen.value :
      isPreviewRightForCurrentRowOpen.value;
  });

  const previewAriaLabel = computed(() => {
    return getTranslatedText({
      placeholder: isPreviewForCurrentRowOpen.value ?
        "_A_TABLE_ROW_PREVIEW_CLOSE_" :
        "_A_TABLE_ROW_PREVIEW_OPEN_",
    });
  });

  const previewAttributes = computed(() => {
    if (!hasPreviewLocal.value) {
      return {};
    }

    return {
      "aria-label": previewAriaLabel.value,
      // The down preview is rendered right after the row, the right preview is a separate panel
      "aria-expanded": isPreviewDown.value ? isPreviewForCurrentRowOpen.value : undefined,
    };
  });

  const rowClassPreview = computed(() => {
    if (!hasPreviewLocal.value) {
      return undefined;
    }

    return {
      a_table__row_preview_open: isPreviewRightForCurrentRowOpen.value,
      a_table__row_preview_was_open: isPreviewRightForCurrentRowWasOpen.value,
    };
  });

  return {
    hasPreviewLocal,
    previewAttributes,
    rowClassPreview,
  };
}
