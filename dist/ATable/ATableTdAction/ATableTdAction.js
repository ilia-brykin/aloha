import e from "../../compositionAPI/AMobileAPI.js";
import t from "../../ADropdown/ADropdown.js";
import n from "../../AGroupButtonDropdown/AGroupButtonDropdown.js";
import r from "../ATableHeaderThAction/compositionAPI/StylesThTdAction.js";
import i from "../ATableListItem/ATableListItem.js";
import a from "./compositionAPI/ColumnsCountAPI.js";
import o from "../compositionAPI/RowActionsAPI.js";
import s from "./compositionAPI/RowNumberAPI.js";
import { h as c } from "vue";
import { isUndefined as l } from "lodash-es";
//#region src/ATable/ATableTdAction/ATableTdAction.js
var u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", d = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-plus-lg\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2\"/>\n</svg>", f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-three-dots\" viewBox=\"0 0 16 16\">\n  <path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/>\n</svg>", p = {
	name: "ATableTdAction",
	props: {
		columnActionsBtnGroupMaxWidthStyle: {
			type: String,
			required: !1,
			default: void 0
		},
		columnActionsView: {
			type: String,
			required: !0
		},
		disabledRowActions: {
			type: Boolean,
			required: !1
		},
		isFooter: {
			type: Boolean,
			required: !1
		},
		isRowActionsStickyLocal: {
			type: Boolean,
			required: !0
		},
		row: {
			type: Object,
			required: !0
		},
		rowActionsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		rowIndex: {
			type: Number,
			required: !0
		},
		rowIndexPath: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	inject: [
		"columnActionsOnePlusDropdownOptions",
		"columnsScrollInvisible",
		"tableId",
		"useRem"
	],
	setup(t) {
		let { isMobileWidth: n } = e(), { buttonActionsId: i, isRowActionsDropdownVisible: c, rowActionsFiltered: l } = o(t), { columnsScrollInvisibleText: u, countColumnsScrollInvisible: d, isColumnsScrollInvisibleDropdownVisible: f } = a(), { rowNumber: p } = s(t), { stylesThTd: m } = r();
		return {
			buttonActionsId: i,
			columnsScrollInvisibleText: u,
			countColumnsScrollInvisible: d,
			isColumnsScrollInvisibleDropdownVisible: f,
			isMobileWidth: n,
			isRowActionsDropdownVisible: c,
			rowActionsFiltered: l,
			rowNumber: p,
			stylesThTd: m
		};
	},
	render() {
		return c("div", {
			role: "cell",
			class: ["a_table__td a_table__cell a_table__cell_action", { a_table__cell_action_sticky: this.isRowActionsStickyLocal }],
			...this.stylesThTd
		}, [c("div", { class: ["a_table__cell__child", this.rowActionsClass] }, [this.isColumnsScrollInvisibleDropdownVisible && c(t, {
			buttonClass: "a_btn a_btn_link a_text_nowrap",
			buttonIconLeft: d,
			buttonIconClass: "a_table__cell_action__additional_icon",
			buttonTitle: "_A_TABLE_DROPDOWN_HIDE_FIELDS_TITLE_{{count}}_",
			buttonTextScreenReader: "_A_TABLE_DROPDOWN_HIDE_FIELDS_TITLE_{{count}}_",
			buttonText: this.columnsScrollInvisibleText,
			buttonTextClass: "a_table__cell_action__additional_text",
			buttonTextAriaHidden: !0,
			extra: { count: this.countColumnsScrollInvisible },
			dropdownClass: "a_p_0 a_overflow_x_hidden a_table__extra_dropdown",
			dropdownTag: "div",
			hasCaret: !1,
			floatingFlip: {
				use: !0,
				fallbackPlacements: ["top-end", "left"]
			},
			inBody: !0,
			placement: "bottom-end",
			menuWidth: 600,
			isCloseByClickInside: !1,
			useRem: this.useRem
		}, { dropdown: () => [c("dl", { class: "a_list_dl a_list_dl_dt_right" }, [this.columnsScrollInvisible.map((e, t) => c(i, {
			column: e,
			columnIndex: t,
			row: this.row,
			rowIndex: this.rowIndex,
			isFooter: this.isFooter
		}, this.$slots))])] }), this.isRowActionsDropdownVisible || this.$slots.rowActions ? c("div", { class: "a_table__cell_action__group" }, [this.$slots.rowActions ? this.$slots.rowActions({
			tableId: this.tableId,
			row: this.row,
			rowIndex: this.rowIndex,
			isFooter: this.isFooter
		}) : "", this.isRowActionsDropdownVisible ? this.columnActionsView === "dropdown" || this.isMobileWidth && this.columnActionsOnePlusDropdownOptions.indexFirstDropdownActionMobile === 0 ? c(t, {
			id: this.buttonActionsId,
			actions: this.rowActionsFiltered,
			buttonClass: "a_btn a_btn_secondary a_table__cell_action__btn",
			buttonIconLeft: f,
			buttonTextScreenReader: "_A_TABLE_DROPDOWN_ACTIONS_TITLE_{{rowNumber}}_",
			buttonTitle: "_A_TABLE_DROPDOWN_ACTIONS_TITLE_{{rowNumber}}_",
			disabled: this.disabledRowActions,
			extra: { rowNumber: this.rowNumber },
			hasCaret: !1,
			inBody: !0,
			placement: "bottom-end",
			useRem: this.useRem
		}, this.$slots) : c(n, {
			class: "a_d_inline_block",
			style: this.columnActionsBtnGroupMaxWidthStyle,
			actions: this.rowActionsFiltered,
			dropdownAttributes: {
				id: this.buttonActionsId,
				buttonClass: "a_btn a_btn_secondary a_table__cell_action__btn",
				buttonIconLeft: u,
				buttonTextScreenReader: "_A_TABLE_DROPDOWN_ACTIONS_TITLE_{{rowNumber}}_",
				buttonTitle: "_A_TABLE_DROPDOWN_ACTIONS_TITLE_{{rowNumber}}_",
				extra: { rowNumber: this.rowNumber },
				hasCaret: !1,
				inBody: !0,
				placement: "bottom-end"
			},
			disabled: this.disabledRowActions,
			btnGroupClass: l(this.columnActionsOnePlusDropdownOptions.btnGroupClass) ? "a_btn_group a_btn_group_table" : this.columnActionsOnePlusDropdownOptions.btnGroupClass,
			hasDividerBeforeDropdown: this.columnActionsOnePlusDropdownOptions.hasDividerBeforeDropdown || !1,
			indexFirstDropdownAction: l(this.columnActionsOnePlusDropdownOptions.indexFirstDropdownAction) ? 1 : this.columnActionsOnePlusDropdownOptions.indexFirstDropdownAction,
			indexFirstDropdownActionMobile: l(this.columnActionsOnePlusDropdownOptions.indexFirstDropdownActionMobile) ? 1 : this.columnActionsOnePlusDropdownOptions.indexFirstDropdownActionMobile,
			minDropdownActions: l(this.columnActionsOnePlusDropdownOptions.minDropdownActions) ? 1 : this.columnActionsOnePlusDropdownOptions.minDropdownActions,
			actionsClasses: this.columnActionsOnePlusDropdownOptions.actionsClasses || ["a_btn a_btn_primary a_text_truncate"]
		}, this.$slots) : ""]) : ""])]);
	}
};
//#endregion
export { p as default };
