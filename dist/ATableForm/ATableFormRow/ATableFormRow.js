import e from "../../AAlert/AAlert.js";
import t from "../../ui/AErrors/AErrors.js";
import n from "../ATableFormCell/ATableFormCell.js";
import r from "../ATableFormCellAction/ATableFormCellAction.js";
import i from "../ATableFormCellDnd/ATableFormCellDnd.js";
import a from "../ATableFormCellList/ATableFormCellList.js";
import o from "../ATableFormTh/ATableFormTh.js";
import s from "./compositionAPI/ClassAPI.js";
import c from "./compositionAPI/EditAPI.js";
import l from "./compositionAPI/ErrorsAPI.js";
import u from "./compositionAPI/FocusAPI.js";
import d from "./compositionAPI/IdAPI.js";
import { h as f, nextTick as p } from "vue";
import { cloneDeep as m, get as h, isFunction as g } from "lodash-es";
//#region src/ATableForm/ATableFormRow/ATableFormRow.js
var _ = [
	"a",
	"button",
	"[contenteditable]",
	"[role='button']",
	"[role='checkbox']",
	"[role='combobox']",
	"[role='link']",
	"[role='menuitem']",
	"[role='option']",
	"[role='radio']",
	"[role='switch']",
	"[role='textbox']"
].join(","), v = (e) => !!e && (e.disabled || e.hasAttribute("readonly") || e.getAttribute("aria-disabled") === "true" || e.getAttribute("aria-readonly") === "true"), y = (e, t) => {
	let n = e.target?.closest?.("[data-column-id]");
	if (n?.dataset.columnId) return n.dataset.columnId;
	let r = e.target?.closest?.("[id]")?.id;
	if (r?.startsWith(t)) return r.slice(t.length);
}, b = {
	name: "ATableFormRow",
	props: {
		actionsClasses: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		actionsDisabledCallback: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		actionsHideCallback: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		actionsTitleCallback: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		allColumnsLength: {
			type: Number,
			required: !0
		},
		canMoveRowDown: {
			type: Function,
			required: !0
		},
		canMoveRowUp: {
			type: Function,
			required: !0
		},
		cellTag: {
			type: String,
			required: !1,
			default: void 0
		},
		changeModel: {
			type: Function,
			required: !1,
			default: void 0
		},
		columns: {
			type: Array,
			required: !0
		},
		columnsStylesGrow: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		draggedRowIndex: {
			type: Number,
			required: !1,
			default: void 0
		},
		editModel: {
			type: Object,
			required: !1,
			default: void 0
		},
		editFocusColumnId: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		fullWidthRowCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		hasActionsColumn: {
			type: Boolean,
			required: !1,
			default: !1
		},
		hasActiveEditRow: {
			type: Boolean,
			required: !1,
			default: !1
		},
		id: {
			type: String,
			required: !0
		},
		isActionsSticky: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isActiveEditMode: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isCreateMode: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDeletable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDeletableConfirm: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDndDisabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDndLocked: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDragAndDrop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isEditable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isEditOnRowClick: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isFooter: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isHeader: {
			type: Boolean,
			required: !1,
			default: !1
		},
		moveRowDown: {
			type: Function,
			required: !0
		},
		moveRowUp: {
			type: Function,
			required: !0
		},
		onCancelEditRow: {
			type: Function,
			required: !0
		},
		onDeleteRow: {
			type: Function,
			required: !0
		},
		onDragend: {
			type: Function,
			required: !0
		},
		onDragleave: {
			type: Function,
			required: !1,
			default: void 0
		},
		onDragover: {
			type: Function,
			required: !1,
			default: void 0
		},
		onDragstart: {
			type: Function,
			required: !0
		},
		onDrop: {
			type: Function,
			required: !1,
			default: void 0
		},
		onEditRow: {
			type: Function,
			required: !0
		},
		row: {
			type: Object,
			required: !0
		},
		rowClass: {
			type: [
				String,
				Object,
				Array,
				Function
			],
			required: !1,
			default: void 0
		},
		rowIndex: {
			type: Number,
			required: !0
		},
		rows: {
			type: Array,
			required: !0
		},
		rowView: {
			type: String,
			required: !1,
			default: "table",
			validator: (e) => ["list", "table"].includes(e)
		},
		saveRow: {
			type: Function,
			required: !0
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		trClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		widths: {
			type: Object,
			required: !1,
			default: () => ({})
		}
	},
	setup(e) {
		let { idTr: t } = d(e), { focusEditableElementByColumnId: n, focusFirstEditableElement: r } = u({ idTr: t }), { errorsLocal: i, hasErrors: a, optionsListForErrors: o } = l(e), { rowClassLocal: f, trClassLocal: p } = s(e, { hasErrors: a }), { cancelEditRow: m, isSaving: h, modelLocal: g, saveEditRow: _, updateModelLocal: v } = c(e, { errorsLocal: i });
		return {
			cancelEditRow: m,
			errorsLocal: i,
			focusFirstEditableElement: r,
			focusEditableElementByColumnId: n,
			hasErrors: a,
			rowClassLocal: f,
			idTr: t,
			isSaving: h,
			modelLocal: g,
			optionsListForErrors: o,
			saveEditRow: _,
			trClassLocal: p,
			updateModelLocal: v
		};
	},
	computed: {
		canEditOnRowClick() {
			if (!this.isEditOnRowClick || !this.isEditable || this.isFullWidthRow || this.isActiveEditMode || this.isCreateMode || this.isFooter || this.isHeader || this.hasActiveEditRow) return !1;
			let e = h(this.actionsHideCallback, "edit");
			if (g(e) && e({
				row: this.row,
				rowIndex: this.rowIndex
			})) return !1;
			let t = h(this.actionsDisabledCallback, "edit");
			return !(g(t) && t({
				row: this.row,
				rowIndex: this.rowIndex
			}));
		},
		isFullWidthRow() {
			return this.isHeader || this.isCreateMode || this.isActiveEditMode || !g(this.fullWidthRowCallback) ? !1 : !!this.$slots.fullWidthRow && !!this.fullWidthRowCallback({
				isFooter: this.isFooter,
				row: this.row,
				rowIndex: this.rowIndex
			});
		},
		currentRowData() {
			return this.isActiveEditMode && this.modelLocal ? this.modelLocal : this.row;
		}
	},
	methods: { onRowClick(e) {
		if (!this.canEditOnRowClick || e.target?.closest?.(".a_table_form__cell_actions, .a_table_form__cell_reorder")) return;
		let t = e.target?.closest?.(_);
		(!t || v(t)) && this.onEditRow({
			focusColumnId: y(e, this.idTr),
			id: this.idTr,
			row: this.row,
			rowIndex: this.rowIndex
		});
	} },
	watch: { isActiveEditMode: {
		immediate: !0,
		handler(e) {
			e ? (this.modelLocal = m(this.editModel === void 0 ? this.row : this.editModel), this.errorsLocal = {}, p(() => {
				this.focusEditableElementByColumnId(this.editFocusColumnId) || this.focusFirstEditableElement();
			})) : (this.errorsLocal = {}, this.isSaving = !1);
		}
	} },
	render() {
		let s = [];
		this.isActiveEditMode && this.texts.editInfoText && s.push(f("tr", {
			class: "a_table_form__row a_table_form__row_info",
			key: `info_${this.rowIndex}`
		}, [f("td", {
			class: "a_table_form__cell a_table_form__cell_info",
			colspan: this.allColumnsLength
		}, [f(e, {
			alertClass: "a_table_form__info",
			html: this.texts.editInfoText,
			isVisible: !0,
			type: "info"
		})])]));
		let c;
		return this.isFullWidthRow && (c = [f("td", {
			class: "a_table_form__cell a_table_form__cell_full_width",
			colspan: this.allColumnsLength
		}, this.$slots.fullWidthRow({
			isFooter: this.isFooter,
			row: this.row,
			rowIndex: this.rowIndex,
			rows: this.rows
		}))]), s.push(f("tr", {
			id: this.idTr,
			"aria-grabbed": !this.isHeader && !this.isFooter ? this.draggedRowIndex === this.rowIndex : void 0,
			class: [this.trClassLocal, { a_table_form__row_edit_on_click: this.canEditOnRowClick }],
			key: `main_${this.rowIndex}`,
			onClick: this.onRowClick,
			onDragleave: this.onDragleave && ((e) => this.onDragleave(e, this.rowIndex)),
			onDragover: this.onDragover && ((e) => this.onDragover(e, this.rowIndex)),
			onDrop: this.onDrop && ((e) => this.onDrop(e, this.rowIndex))
		}, c || [
			this.isDragAndDrop ? f(i, {
				id: this.idTr,
				canMoveRowDown: this.canMoveRowDown,
				canMoveRowUp: this.canMoveRowUp,
				isCreateMode: this.isCreateMode,
				isDndDisabled: this.isDndDisabled,
				isDndLocked: this.isDndLocked,
				isDragAndDrop: this.isDragAndDrop,
				isFooter: this.isFooter,
				isHeader: this.isHeader,
				moveRowDown: this.moveRowDown,
				moveRowUp: this.moveRowUp,
				onDragend: this.onDragend,
				onDragstart: this.onDragstart,
				rowIndex: this.rowIndex,
				texts: this.texts,
				widths: this.widths
			}) : null,
			...this.rowView === "list" && !this.isHeader ? [f(a, {
				id: this.idTr,
				columns: this.columns,
				errors: this.errorsLocal,
				isCreateMode: this.isCreateMode,
				isEditable: this.isEditable,
				isEditMode: this.isActiveEditMode,
				isFooter: this.isFooter,
				onUpdateRowData: this.updateModelLocal,
				row: this.row,
				rowData: this.currentRowData,
				rowIndex: this.rowIndex,
				rows: this.rows
			}, this.$slots)] : this.columns.map((e, t) => this.isHeader ? f(o, {
				column: e,
				columnStyle: this.columnsStylesGrow[e.id],
				isEditable: this.isEditable
			}, this.$slots) : f(n, {
				id: this.idTr,
				column: e,
				columnIndex: t,
				columnStyle: this.columnsStylesGrow[e.id],
				errorIcon: this.errorIcon,
				errors: this.errorsLocal,
				isCreateMode: this.isCreateMode,
				isEditable: this.isEditable,
				isEditMode: this.isActiveEditMode,
				isFooter: this.isFooter,
				onUpdateRowData: this.updateModelLocal,
				row: this.row,
				rowData: this.currentRowData,
				rowIndex: this.rowIndex,
				rows: this.rows,
				tag: this.cellTag
			}, this.$slots)),
			this.hasActionsColumn ? f(r, {
				id: this.idTr,
				actionsClasses: this.actionsClasses,
				actionsDisabledCallback: this.actionsDisabledCallback,
				actionsHideCallback: this.actionsHideCallback,
				actionsTitleCallback: this.actionsTitleCallback,
				extra: this.extra,
				hasActiveEditRow: this.hasActiveEditRow,
				isActionsSticky: this.isActionsSticky,
				isActiveEditMode: this.isActiveEditMode,
				isDeletable: this.isDeletable,
				isDeletableConfirm: this.isDeletableConfirm,
				isEditable: this.isEditable,
				isFooter: this.isFooter,
				isHeader: this.isHeader,
				isSaving: this.isSaving,
				onCancelEditRow: this.cancelEditRow,
				onDeleteRow: this.onDeleteRow,
				onEditRow: this.onEditRow,
				onSaveEditRow: this.saveEditRow,
				row: this.row,
				rowIndex: this.rowIndex,
				texts: this.texts,
				widths: this.widths
			}) : null
		])), this.rowView === "table" && this.isActiveEditMode && this.hasErrors && s.push(f("tr", {
			class: "a_table_form__row a_table_form__row_errors",
			key: `errors_${this.rowIndex}`
		}, [f("td", {
			class: "a_table_form__cell a_table_form__cell_errors",
			colspan: this.allColumnsLength
		}, [f(t, {
			autoFocus: !0,
			closable: !1,
			errors: this.errorsLocal,
			optionsList: this.optionsListForErrors,
			idPrefix: this.idTr
		})])])), s;
	}
};
//#endregion
export { b as default };
