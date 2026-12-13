import e from "../../ui/AOneCheckbox/AOneCheckbox.js";
import t from "../compositionAPI/DragAndDropParentAPI.js";
import n from "../ATableHeaderThAction/ATableHeaderThAction.js";
import r from "./compositionAPI/CheckboxAPI.js";
import i from "../ATableHeaderTh/ATableHeaderTh.js";
import { h as a } from "vue";
//#region src/ATable/ATableHeader/ATableHeader.js
var o = {
	name: "ATableHeader",
	components: {
		ATableHeaderTh: i,
		ATableHeaderThAction: n
	},
	props: {
		areAllRowsSelected: {
			type: Boolean,
			required: !0
		},
		areAllVisibleRowsSelected: {
			type: Boolean,
			required: !0
		},
		areSomeRowsSelected: {
			type: Boolean,
			required: !0
		},
		disabledOptions: {
			type: Boolean,
			required: !1
		},
		disabledSort: {
			type: Boolean,
			required: !1
		},
		hasMultipleActions: {
			type: Boolean,
			required: !0
		},
		isRowActionsStickyLocal: {
			type: Boolean,
			required: !0
		},
		isSortingMultiColumn: {
			type: Boolean,
			required: !1
		},
		modelSort: {
			type: Array,
			required: !0
		},
		rowsLocalLength: {
			type: Number,
			required: !0
		},
		showFirstSortingSequenceNumber: {
			type: Boolean,
			required: !1
		},
		sortingSequenceNumberClass: {
			type: [String, Object],
			required: !1
		}
	},
	emits: ["setSelectedRowsIndexes"],
	inject: [
		"changeColumnsOrdering",
		"columnsFilteredForRender",
		"isActionColumnVisible",
		"isMobile",
		"isMultipleActionsActive"
	],
	setup(e, n) {
		let { columnIndexDraggable: i, dragstart: a, dragenter: o, dragleave: s, dragend: c, drop: l, isDragstart: u, root: d } = t({
			classOver: "a_table__th_over",
			classOverRight: "a_table__th_over_right",
			classOverParent: "a_table__th",
			inHeader: !0
		}), { isCheckboxDisabled: f, isCheckboxIndeterminate: p, labelCheckbox: m, modelValueCheckboxLocal: h, toggleCheckbox: g } = r(e, n);
		return {
			columnIndexDraggable: i,
			dragend: c,
			dragenter: o,
			dragleave: s,
			dragstart: a,
			drop: l,
			isCheckboxDisabled: f,
			isCheckboxIndeterminate: p,
			isDragstart: u,
			labelCheckbox: m,
			modelValueCheckboxLocal: h,
			root: d,
			toggleCheckbox: g
		};
	},
	render() {
		return this.isMobile ? null : a("div", {
			ref: "root",
			role: "rowgroup",
			class: ["a_table__head", { a_table__head_dragstart: this.isDragstart }]
		}, [a("div", {
			class: "a_table__row a_table__head__row",
			role: "row",
			onDrop: this.drop
		}, [
			this.isMultipleActionsActive && a("div", {
				role: "columnheader",
				class: "a_table__th a_table__cell a_table__cell_checkbox",
				style: "width: 50px; min-width: 50px; max-width: 50px;",
				"aria-colindex": 1
			}, [a(e, {
				isWidthAuto: !0,
				modelValue: this.modelValueCheckboxLocal,
				indeterminate: this.isCheckboxIndeterminate,
				disabled: this.isCheckboxDisabled,
				label: this.labelCheckbox,
				labelClass: "a_sr_only",
				isLabelTitle: !0,
				"onUpdate:modelValue": this.toggleCheckbox
			})]),
			this.columnsFilteredForRender.map((e, t) => a(i, {
				ref: "th",
				column: e,
				columnIndex: t,
				columnIndexDraggable: this.columnIndexDraggable,
				disabledSort: this.disabledSort,
				hasMultipleActions: this.hasMultipleActions,
				isSortingMultiColumn: this.isSortingMultiColumn,
				modelSort: this.modelSort,
				showFirstSortingSequenceNumber: this.showFirstSortingSequenceNumber,
				sortingSequenceNumberClass: this.sortingSequenceNumberClass,
				onDragstartParent: this.dragstart,
				onDragenterParent: this.dragenter,
				onDragleaveParent: this.dragleave,
				onDragendParent: this.dragend
			}, this.$slots)),
			this.isActionColumnVisible && a(n, {
				disabledOptions: this.disabledOptions,
				isRowActionsStickyLocal: this.isRowActionsStickyLocal
			})
		])]);
	}
};
//#endregion
export { o as default };
