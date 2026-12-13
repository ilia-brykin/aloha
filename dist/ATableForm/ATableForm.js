import e from "../ATranslation/ATranslation.js";
import t from "../AButton/AButton.js";
import n from "../ui/ARequired/ARequired.js";
import r from "./ATableFormRow/ATableFormRow.js";
import i from "./compositionAPI/ClassesAPI.js";
import a from "./compositionAPI/ColumnsAPI.js";
import o from "./compositionAPI/ColumnsGrowAPI.js";
import s from "./compositionAPI/DeleteAPI.js";
import c from "./compositionAPI/DragAndDropAPI.js";
import l from "./compositionAPI/EditAPI.js";
import u from "./compositionAPI/IconsAPI.js";
import d from "./compositionAPI/RowsAPI.js";
import f from "./compositionAPI/TextsAPI.js";
import p from "./compositionAPI/WidthsAPI.js";
import { computed as m, h, onBeforeUnmount as g, onMounted as _, ref as v, toRef as y } from "vue";
import { get as b, isFunction as x, uniqueId as S } from "lodash-es";
var C = {
	name: "ATableForm",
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
		addRow: {
			type: Function,
			required: !1,
			default: void 0
		},
		columns: {
			type: Array,
			required: !0
		},
		columnsDefaultValue: {
			type: [String, Number],
			required: !1,
			default: ""
		},
		changeModel: {
			type: Function,
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: String,
			required: !1,
			default: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-exclamation-circle-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4m.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2\"/>\n</svg>"
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		focusAfterMove: {
			type: Boolean,
			required: !1,
			default: !0
		},
		fullWidthRowCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		icons: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		id: {
			type: String,
			required: !1,
			default: () => S("a_table_form_")
		},
		isActionsSticky: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isAddable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isColumnsGrow: {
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
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		label: {
			type: [String, Number],
			required: !1,
			default: ""
		},
		labelClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		labelTag: {
			type: String,
			required: !1,
			default: "h2"
		},
		prepareEditModel: {
			type: Function,
			required: !1,
			default: void 0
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
		rowView: {
			type: String,
			required: !1,
			default: "table",
			validator: (e) => ["list", "table"].includes(e)
		},
		rows: {
			type: Array,
			required: !1,
			default: () => []
		},
		rowsFooter: {
			type: Array,
			required: !1,
			default: () => []
		},
		saveRow: {
			type: Function,
			required: !1,
			default: () => void 0
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		widths: {
			type: Object,
			required: !1,
			default: () => ({})
		}
	},
	emits: [
		"deleteRow",
		"moveRow",
		"updateRows"
	],
	setup(e, t) {
		let n = y(e, "actionsDisabledCallback"), r = y(e, "actionsTitleCallback"), h = v(!1), { allColumnsLength: S, columnsVisible: C, hasActionsColumn: w } = a(e, { isAddRowActive: h }), { getRowKey: T, hasRows: E, hasRowsFooter: D } = d(e), { textsLocal: O } = f(e), { widthsLocal: k } = p(e), { iconsLocal: A } = u(e), { actionsClassesLocal: j } = i(e), { activeEditRowKey: M, activeEditModel: N, activeEditFocusColumnId: P, canAddRow: F, hasActiveEditRow: I, hasRequiredEditableColumns: ee, onAddRow: L, onCancelEditRow: R, onEditRow: z } = l(e, {
			columnsVisible: C,
			getRowKey: T,
			isAddRowActive: h
		}), { columnsStylesGrow: B, destroyColumnsGrowObserver: V, initColumnsGrowObserver: H } = o(e, {
			columnsVisible: C,
			hasActionsColumn: w,
			hasActiveEditRow: I,
			widthsLocal: k
		});
		_(() => {
			H();
		}), g(() => {
			V();
		});
		let { canMoveRowDown: U, canMoveRowUp: W, dragOverPosition: G, dragOverRowIndex: K, draggedRowIndex: q, isDndDisabledForRow: J, isDndLockedForRow: Y, moveRowDown: X, moveRowUp: Z, onDragend: Q, onDragleave: $, onDragover: te, onDragstart: ne, onDrop: re } = c(e, t, { isDndDisabled: I }), { onDeleteRow: ie } = s(e, t), ae = m(() => {
			if (I.value) return !0;
			let e = b(n.value, "add");
			return x(e) ? e() : !1;
		});
		return {
			activeEditFocusColumnId: P,
			activeEditRowKey: M,
			activeEditModel: N,
			allColumnsLength: S,
			addTitle: m(() => {
				let e = b(r.value, "add");
				return x(e) ? e() : O.value.actionAddRow;
			}),
			canAddRow: F,
			canMoveRowDown: U,
			canMoveRowUp: W,
			actionsClassesLocal: j,
			columnsStylesGrow: B,
			columnsVisible: C,
			draggedRowIndex: q,
			dragOverPosition: G,
			dragOverRowIndex: K,
			isDndDisabledForRow: J,
			isDndLockedForRow: Y,
			getRowKey: T,
			hasActionsColumn: w,
			hasActiveEditRow: I,
			hasRequiredEditableColumns: ee,
			hasRows: E,
			hasRowsFooter: D,
			iconsLocal: A,
			isAddDisabled: ae,
			isAddRowActive: h,
			moveRowDown: X,
			moveRowUp: Z,
			onAddRow: L,
			onCancelEditRow: R,
			onDeleteRow: ie,
			onDragend: Q,
			onDragleave: $,
			onDragover: te,
			onDragstart: ne,
			onDrop: re,
			onEditRow: z,
			textsLocal: O,
			widthsLocal: k
		};
	},
	render() {
		return h("div", { class: "a_table_form" }, [
			this.$slots.label ? this.$slots.label() : this.label && h(e, {
				class: ["a_table_form__label", this.labelClass],
				html: this.label,
				tag: this.labelTag
			}),
			this.$slots.requiredPrepend && this.$slots.requiredPrepend(),
			this.hasRequiredEditableColumns && h(n),
			this.$slots.requiredAppend && this.$slots.requiredAppend(),
			h("div", { class: "a_table_form__wrapper" }, [h("table", {
				id: this.id,
				class: ["a_table_form__table", {
					a_table_form_drag_active: this.draggedRowIndex !== void 0,
					a_table_form__table_list: this.rowView === "list"
				}]
			}, [
				this.rowView === "table" && h("thead", { class: "a_table_form__head" }, [h(r, {
					id: this.id,
					actionsClasses: this.actionsClasses,
					actionsDisabledCallback: this.actionsDisabledCallback,
					actionsHideCallback: this.actionsHideCallback,
					actionsTitleCallback: this.actionsTitleCallback,
					allColumnsLength: this.allColumnsLength,
					canMoveRowDown: this.canMoveRowDown,
					canMoveRowUp: this.canMoveRowUp,
					cellTag: "th",
					changeModel: this.changeModel,
					columns: this.columnsVisible,
					columnsStylesGrow: this.columnsStylesGrow,
					draggedRowIndex: this.draggedRowIndex,
					extra: this.extra,
					hasActionsColumn: this.hasActionsColumn,
					hasActiveEditRow: this.hasActiveEditRow,
					isActionsSticky: this.isActionsSticky,
					isActiveEditMode: !1,
					isDeletable: this.isDeletable,
					isDeletableConfirm: this.isDeletableConfirm,
					isDndDisabled: this.hasActiveEditRow,
					isDragAndDrop: this.isDragAndDrop,
					isEditable: this.isEditable,
					isEditOnRowClick: !1,
					isHeader: !0,
					moveRowDown: this.moveRowDown,
					moveRowUp: this.moveRowUp,
					onCancelEditRow: this.onCancelEditRow,
					onDeleteRow: this.onDeleteRow,
					onDragend: this.onDragend,
					onDragstart: this.onDragstart,
					onEditRow: this.onEditRow,
					row: {},
					rowIndex: 0,
					rowView: this.rowView,
					rows: this.rows,
					saveRow: this.saveRow,
					texts: this.textsLocal,
					trClass: "a_table_form__row a_table_form__row_head",
					widths: this.widthsLocal
				}, this.$slots)]),
				h("tbody", { class: "a_table_form__body" }, this.hasRows || this.isAddRowActive ? [...this.rows.map((e, t) => {
					let n = this.getRowKey({
						row: e,
						rowIndex: t
					});
					return h(r, {
						key: n,
						id: this.id,
						actionsClasses: this.actionsClassesLocal,
						actionsDisabledCallback: this.actionsDisabledCallback,
						actionsHideCallback: this.actionsHideCallback,
						actionsTitleCallback: this.actionsTitleCallback,
						allColumnsLength: this.allColumnsLength,
						canMoveRowDown: this.canMoveRowDown,
						canMoveRowUp: this.canMoveRowUp,
						changeModel: this.changeModel,
						columns: this.columnsVisible,
						columnsStylesGrow: this.columnsStylesGrow,
						draggedRowIndex: this.draggedRowIndex,
						editModel: this.activeEditRowKey === n ? this.activeEditModel : void 0,
						editFocusColumnId: this.activeEditRowKey === n ? this.activeEditFocusColumnId : void 0,
						errorIcon: this.errorIcon,
						extra: this.extra,
						fullWidthRowCallback: this.fullWidthRowCallback,
						hasActionsColumn: this.hasActionsColumn,
						hasActiveEditRow: this.hasActiveEditRow,
						isActionsSticky: this.isActionsSticky,
						isActiveEditMode: this.activeEditRowKey === n,
						isCreateMode: !1,
						isDeletable: this.isDeletable,
						isDeletableConfirm: this.isDeletableConfirm,
						isDndDisabled: this.isDndDisabledForRow(t),
						isDndLocked: this.isDndLockedForRow(t),
						isDragAndDrop: this.isDragAndDrop,
						isEditable: this.isEditable,
						isEditOnRowClick: this.isEditOnRowClick,
						moveRowDown: this.moveRowDown,
						moveRowUp: this.moveRowUp,
						onCancelEditRow: this.onCancelEditRow,
						onDeleteRow: this.onDeleteRow,
						onDragend: this.onDragend,
						onDragleave: this.onDragleave,
						onDragover: this.onDragover,
						onDragstart: this.onDragstart,
						onDrop: this.onDrop,
						onEditRow: this.onEditRow,
						row: e,
						rowClass: this.rowClass,
						rowIndex: t,
						rowView: this.rowView,
						rows: this.rows,
						saveRow: this.saveRow,
						texts: this.textsLocal,
						widths: this.widthsLocal,
						trClass: ["a_table_form__row", {
							a_table_form__row_drag_after: this.dragOverRowIndex === t && this.dragOverPosition === "after",
							a_table_form__row_drag_before: this.dragOverRowIndex === t && this.dragOverPosition === "before",
							a_table_form__row_drag_over: this.dragOverRowIndex === t,
							a_table_form__row_dragging: this.draggedRowIndex === t
						}]
					}, this.$slots);
				}), this.isAddRowActive && h(r, {
					id: this.id,
					actionsClasses: this.actionsClassesLocal,
					actionsDisabledCallback: this.actionsDisabledCallback,
					actionsHideCallback: this.actionsHideCallback,
					actionsTitleCallback: this.actionsTitleCallback,
					allColumnsLength: this.allColumnsLength,
					canMoveRowDown: this.canMoveRowDown,
					canMoveRowUp: this.canMoveRowUp,
					changeModel: this.changeModel,
					columns: this.columnsVisible,
					columnsStylesGrow: this.columnsStylesGrow,
					draggedRowIndex: this.draggedRowIndex,
					editModel: this.activeEditModel,
					errorIcon: this.errorIcon,
					extra: this.extra,
					hasActionsColumn: this.hasActionsColumn,
					hasActiveEditRow: this.hasActiveEditRow,
					isActionsSticky: this.isActionsSticky,
					isActiveEditMode: !0,
					isCreateMode: !0,
					isDeletable: !1,
					isDeletableConfirm: !1,
					isDndDisabled: !0,
					isDragAndDrop: this.isDragAndDrop,
					isEditable: !0,
					isEditOnRowClick: !1,
					key: "body_create",
					moveRowDown: this.moveRowDown,
					moveRowUp: this.moveRowUp,
					onCancelEditRow: this.onCancelEditRow,
					onDeleteRow: this.onDeleteRow,
					onDragend: this.onDragend,
					onDragleave: this.onDragleave,
					onDragover: this.onDragover,
					onDragstart: this.onDragstart,
					onDrop: this.onDrop,
					onEditRow: this.onEditRow,
					row: {},
					rowClass: this.rowClass,
					rowIndex: this.rows.length,
					rowView: this.rowView,
					rows: this.rows,
					saveRow: this.addRow,
					texts: this.textsLocal,
					trClass: "a_table_form__row a_table_form__row_create",
					widths: this.widthsLocal
				}, this.$slots)] : [h("tr", { class: "a_table_form__row a_table_form__row_empty" }, [h("td", {
					class: "a_table_form__cell a_table_form__empty",
					colspan: this.allColumnsLength
				}, [h(e, {
					tag: "span",
					text: this.textsLocal.emptyText
				})])])]),
				this.hasRowsFooter && h("tfoot", { class: "a_table_form__foot" }, this.rowsFooter.map((e, t) => h(r, {
					id: this.id,
					actionsClasses: this.actionsClassesLocal,
					actionsDisabledCallback: this.actionsDisabledCallback,
					actionsHideCallback: this.actionsHideCallback,
					actionsTitleCallback: this.actionsTitleCallback,
					allColumnsLength: this.allColumnsLength,
					canMoveRowDown: this.canMoveRowDown,
					canMoveRowUp: this.canMoveRowUp,
					changeModel: this.changeModel,
					columns: this.columnsVisible,
					columnsStylesGrow: this.columnsStylesGrow,
					draggedRowIndex: this.draggedRowIndex,
					extra: this.extra,
					fullWidthRowCallback: this.fullWidthRowCallback,
					hasActionsColumn: this.hasActionsColumn,
					hasActiveEditRow: this.hasActiveEditRow,
					isActionsSticky: this.isActionsSticky,
					isActiveEditMode: !1,
					isDeletable: this.isDeletable,
					isDeletableConfirm: this.isDeletableConfirm,
					isDndDisabled: this.hasActiveEditRow,
					isDragAndDrop: this.isDragAndDrop,
					isEditable: this.isEditable,
					isEditOnRowClick: !1,
					isFooter: !0,
					key: this.getRowKey({
						isFooter: !0,
						row: e,
						rowIndex: t
					}),
					moveRowDown: this.moveRowDown,
					moveRowUp: this.moveRowUp,
					onCancelEditRow: this.onCancelEditRow,
					onDeleteRow: this.onDeleteRow,
					onDragend: this.onDragend,
					onDragstart: this.onDragstart,
					onEditRow: this.onEditRow,
					row: e,
					rowClass: this.rowClass,
					rowIndex: t,
					rowView: this.rowView,
					rows: this.rowsFooter,
					saveRow: this.saveRow,
					texts: this.textsLocal,
					widths: this.widthsLocal,
					trClass: "a_table_form__row a_table_form__row_footer"
				}, this.$slots)))
			])]),
			this.canAddRow && h("div", { class: "a_mt_3 a_text_right" }, [h(t, {
				class: this.actionsClassesLocal.addRow,
				disabled: this.isAddDisabled,
				extra: this.extra,
				iconLeft: this.iconsLocal.actionAddRow,
				text: this.textsLocal.actionAddRow,
				textScreenReader: this.addTitle,
				title: this.addTitle,
				onClick: this.onAddRow
			})])
		]);
	}
};
//#endregion
export { C as default };
