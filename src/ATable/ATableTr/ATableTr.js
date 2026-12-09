import {
  h,
  resolveComponent,
} from "vue";

import AElement from "../../AElement/AElement";
import AGet from "../../AGet/AGet";
import AOneCheckbox from "../../ui/AOneCheckbox/AOneCheckbox";
import ATablePreviewDown from "../ATablePreviewDown/ATablePreviewDown";
import ATableTd from "../ATableTd/ATableTd";
import ATableTdAction from "../ATableTdAction/ATableTdAction";

import AttributesAPI from "./compositionAPI/AttributesAPI";
import CheckboxAPI from "./compositionAPI/CheckboxAPI";
import ChildrenAPI from "./compositionAPI/ChildrenAPI";
import ChildrenToggleAPI from "./compositionAPI/ChildrenToggleAPI";
import MobileAPI from "./compositionAPI/MobileAPI";
import PreviewAPI from "./compositionAPI/PreviewAPI";

import {
  forEach,
} from "lodash-es";

const CaretRightFill = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-right-fill" viewBox="0 0 16 16">
  <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"/>
</svg>`;

export default {
  name: "ATableTr",
  props: {
    allVisibleMobileColumns: {
      type: Array,
      required: true,
    },
    areAllRowsSelected: {
      type: Boolean,
      required: true,
    },
    columnActionsBtnGroupMaxWidthStyle: {
      type: String,
      required: false,
      default: undefined,
    },
    columnActionsView: {
      type: String,
      required: true,
    },
    countVisibleMobileColumns: {
      type: Number,
      required: true,
    },
    virtualAriaRowindex: {
      type: Number,
      required: false,
      default: undefined,
    },
    disabledPreview: {
      type: Boolean,
      required: false,
    },
    disabledPreviewRowCallback: {
      type: Function,
      required: false,
    },
    disabledRowActions: {
      type: Boolean,
      required: false,
    },
    isFooter: {
      type: Boolean,
      required: false,
    },
    isOneOfParentsClose: {
      type: Boolean,
      required: false,
    },
    isPreviewDownOpen: {
      type: Boolean,
      required: false,
    },
    isRowActionsStickyLocal: {
      type: Boolean,
      required: true,
    },
    isTree: {
      type: Boolean,
      required: false,
    },
    isTreeCollapsible: {
      type: Boolean,
      required: false,
      default: true,
    },
    isTreeOpened: {
      type: Boolean,
      required: false,
    },
    keyChildren: {
      type: String,
      required: false,
      default: undefined,
    },
    keyId: {
      type: String,
      required: false,
      default: "id",
    },
    level: {
      type: Number,
      required: true,
    },
    row: {
      type: Object,
      required: true,
    },
    rowActionsClass: {
      type: [String, Object],
      required: false,
      default: undefined,
    },
    rowClass: {
      type: [String, Object, Function],
      required: false,
      default: undefined,
    },
    rowIndex: {
      type: Number,
      required: true,
    },
    rowIndexPath: {
      type: String,
      required: false,
      default: undefined,
    },
    isVirtualRow: {
      type: Boolean,
      required: false,
    },
    virtualItemSize: {
      type: Number,
      required: false,
      default: undefined,
    },
    // virtual scrolling: the style of the row with the focus out of the window (absolute at its place)
    virtualStyle: {
      type: Object,
      required: false,
      default: undefined,
    },
    // virtual tree: the table keeps the open state, the row does not render its children (a flat list of the rows)
    virtualTreeOpen: {
      type: Boolean,
      required: false,
      default: undefined,
    },
    rowsLength: {
      type: Number,
      required: true,
    },
    selectedRowsIndexes: {
      type: Object,
      required: true,
    },
  },
  emits: [
    "setSelectedRowsIndexes",
    "toggleVirtualTree",
  ],
  setup(props, context) {
    const {
      ariaTreeAttributes,
      children,
      hasChildren,
      levelForChildren,
      rowClassLevelChildren,
    } = ChildrenAPI(props);

    const {
      ariaExpanded,
      initIsChildrenOpen,
      isOneOfParentsCloseForChildren,
      rowClassChildren,
      toggleChildren,
    } = ChildrenToggleAPI(props, context, {
      hasChildren,
    });

    const {
      hasPreviewLocal,
      previewAttributes,
      rowClassPreview,
    } = PreviewAPI(props, {
      hasChildren,
    });

    const {
      disabledPreviewRow,
      eventsLocal,
      roleLocal,
      rowClassComputed,
      rowHtmlId,
    } = AttributesAPI(props, {
      hasChildren,
      hasPreviewLocal,
      rowClassChildren,
      rowClassLevelChildren,
      rowClassPreview,
      toggleChildren,
    });

    const {
      countInvisibleMobileColumns,
      isAllColumnsVisibleMobile,
      isBtnToggleAllColumnsVisible,
      textBtnToggleAllColumns,
      toggleAllColumnsVisibleMobile,
    } = MobileAPI(props);

    const {
      isCheckboxDisabled,
      isCheckboxVisible,
      isRowSelected,
      labelCheckbox,
      toggleCheckbox,
    } = CheckboxAPI(props, context);

    initIsChildrenOpen();

    return {
      ariaExpanded,
      ariaTreeAttributes,
      children,
      countInvisibleMobileColumns,
      disabledPreviewRow,
      eventsLocal,
      hasChildren,
      isAllColumnsVisibleMobile,
      isBtnToggleAllColumnsVisible,
      isCheckboxDisabled,
      isCheckboxVisible,
      isOneOfParentsCloseForChildren,
      isRowSelected,
      labelCheckbox,
      levelForChildren,
      previewAttributes,
      roleLocal,
      rowClassComputed,
      rowHtmlId,
      textBtnToggleAllColumns,
      toggleAllColumnsVisibleMobile,
      toggleCheckbox,
      toggleChildren,
    };
  },
  inject: [
    "columnsFilteredForRender",
    "isActionColumnVisible",
    "isMultipleActionsActive",
    "isMobile",
  ],
  render() {
    const ROW_INDEX_PATH = this.rowIndexPath || `${ this.rowIndex }`;
    let tds = [];
    if (this.isMobile && !this.isAllColumnsVisibleMobile) {
      forEach(this.allVisibleMobileColumns, (column, columnIndex) => {
        if (columnIndex + 1 > this.countVisibleMobileColumns) {
          return false;
        }
        tds.push(
          h(ATableTd, {
            key: column.id,
            column,
            columnIndex,
            disabledPreview: this.disabledPreviewRow,
            level: this.level,
            row: this.row,
            rowIndex: this.rowIndex,
            isFooter: this.isFooter,
          }, this.$slots),
        );
      });
    } else {
      tds = this.columnsFilteredForRender.map((column, columnIndex) => {
        return h(ATableTd, {
          key: column.id,
          column,
          columnIndex,
          disabledPreview: this.disabledPreviewRow,
          level: this.level,
          row: this.row,
          rowIndex: this.rowIndex,
          isFooter: this.isFooter,
          showIconChildren: !!(this.isTreeCollapsible && this.hasChildren && columnIndex === 0),
        }, this.$slots);
      });
    }

    const ACTIONS = this.isActionColumnVisible &&
      h(ATableTdAction, {
        columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
        columnActionsView: this.columnActionsView,
        disabledRowActions: this.disabledRowActions,
        row: this.row,
        rowIndex: this.rowIndex,
        rowIndexPath: ROW_INDEX_PATH,
        isFooter: this.isFooter,
        rowActionsClass: this.rowActionsClass,
        isRowActionsStickyLocal: this.isRowActionsStickyLocal,
      }, this.$slots);

    const CHILDREN = this.isMobile ?
      h("div", {
        class: "a_table_mobile__dl__wrapper",
      }, [
        this.$slots.rowMobilePrepend ?
          this.$slots.rowMobilePrepend({
            row: this.row,
            rowIndex: this.rowIndex,
            isFooter: this.isFooter,
          }) :
          "",
        (this.isTreeCollapsible && this.hasChildren) ?
          h(AElement, {
            "aria-hidden": true,
            class: "a_table__row_level__icon",
            classDefault: "",
            iconLeft: CaretRightFill,
            type: "text",
          }) :
          "",
        h("dl", {
          class: "a_table_mobile__dl",
        }, tds),
        this.$slots.rowMobileAppend ?
          this.$slots.rowMobileAppend({
            row: this.row,
            rowIndex: this.rowIndex,
            isFooter: this.isFooter,
          }) :
          "",
      ]) :
      tds;

    return [
      h("div", {
        id: this.rowHtmlId,
        role: this.roleLocal,
        class: [
          this.rowClassComputed,
          {
            a_table__row_selected: this.isMultipleActionsActive && this.isRowSelected && !this.isFooter,
            a_table__row_preview_open: this.isPreviewDownOpen,
          },
        ],
        "aria-expanded": this.ariaExpanded,
        "aria-rowindex": this.virtualAriaRowindex,
        "data-virtual-row": this.isVirtualRow ? "" : undefined,
        style: this.virtualItemSize ?
          { height: `${ this.virtualItemSize }px`, boxSizing: "border-box", overflow: "hidden", ...this.virtualStyle } :
          this.virtualStyle,
        ...this.previewAttributes,
        ...this.ariaTreeAttributes,
        ...this.eventsLocal,
      }, [
        this.isMultipleActionsActive && h("div", {
          class: "a_table__td a_table__cell a_table__cell_checkbox",
          style: `width: 50px; min-width: 50px; max-width: 50px;`,
        }, [
          this.isCheckboxVisible && h(AOneCheckbox, {
            isWidthAuto: true,
            modelValue: this.isRowSelected,
            disabled: this.isCheckboxDisabled,
            label: this.labelCheckbox,
            labelClass: "a_sr_only",
            isLabelTitle: true,
            "onUpdate:modelValue": this.toggleCheckbox,
          }),
        ]),
        CHILDREN,
      this.isMobile ?
        h("div", {
          class: "a_table_mobile__actions_parent",
        }, [
          this.isBtnToggleAllColumnsVisible && h(AElement, {
            class: "a_btn a_btn_link a_table_mobile__columns_btn_toggle",
            extra: {
              count: this.countInvisibleMobileColumns,
            },
            text: this.textBtnToggleAllColumns,
            type: "button",
            onClick: this.toggleAllColumnsVisibleMobile,
          }),
          ACTIONS,
        ]) :
        ACTIONS,
      ]),
      this.isPreviewDownOpen && h(ATablePreviewDown, {
        row: this.row,
        rowIndex: this.rowIndex,
      }, {
        preview: arg => this.$slots.preview ? this.$slots.preview(arg) : undefined,
      }),
      (this.hasChildren && this.virtualTreeOpen === undefined) ?
        this.children.map((row, rowIndex) => {
          return h(resolveComponent("ATableTr"), {
            key: row[this.keyId] || rowIndex,
            allVisibleMobileColumns: this.allVisibleMobileColumns,
            areAllRowsSelected: this.areAllRowsSelected,
            columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
            columnActionsView: this.columnActionsView,
            countVisibleMobileColumns: this.countVisibleMobileColumns,
            disabledPreview: this.disabledPreviewRow,
            disabledRowActions: this.disabledRowActions,
            isFooter: this.isFooter,
            isOneOfParentsClose: this.isOneOfParentsCloseForChildren,
            isPreviewDownOpen: false,
            isRowActionsStickyLocal: this.isRowActionsStickyLocal,
            isTree: this.isTree,
            isTreeCollapsible: this.isTreeCollapsible,
            isTreeOpened: this.isTreeOpened,
            keyChildren: this.keyChildren,
            keyId: this.keyId,
            level: this.levelForChildren,
            row,
            rowActionsClass: this.rowActionsClass,
            rowClass: this.rowClass,
            rowIndex,
            rowIndexPath: `${ ROW_INDEX_PATH }_${ rowIndex }`,
            rowsLength: this.children.length,
            selectedRowsIndexes: this.selectedRowsIndexes,
          }, {
            get: vm => [
              h(AGet, {
                data: vm.row,
                keyLabel: vm.column.keyLabel,
                filter: vm.column.filter,
                filterParameters: vm.column.filterParameters,
                defaultValue: vm.column.defaultValue,
                tag: vm.column.filterTag || "div",
              }),
            ],
            ...this.$slots,
          });
        }) :
        "",
    ];
  },
};
