import e from "../../ui/AOneCheckbox/AOneCheckbox.js";
import t from "../ATableHeaderThAction/ATableHeaderThAction.js";
import n from "../ATableHeader/compositionAPI/CheckboxAPI.js";
import { h as r } from "vue";
//#region src/ATable/ATableGroupedHeader/ATableGroupedHeader.js
var i = {
	name: "ATableGroupedHeader",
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
		columnsForRender: {
			type: Array,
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
	setup(e, t) {
		let { isCheckboxDisabled: r, isCheckboxIndeterminate: i, labelCheckbox: a, modelValueCheckboxLocal: o, toggleCheckbox: s } = n(e, t);
		return {
			isCheckboxDisabled: r,
			isCheckboxIndeterminate: i,
			labelCheckbox: a,
			modelValueCheckboxLocal: o,
			toggleCheckbox: s
		};
	},
	render() {
		return this.isMobile ? null : r("div", {
			ref: "root",
			role: "rowgroup",
			class: "a_table__head"
		}, [r("div", {
			class: "a_table__row a_table__head__row",
			role: "row"
		}, [
			this.isMultipleActionsActive && r("div", {
				role: "columnheader",
				class: "a_table__th a_table__cell a_table__cell_checkbox",
				style: "width: 50px; min-width: 50px; max-width: 50px;",
				"aria-colindex": 1
			}, [r(e, {
				isWidthAuto: !0,
				modelValue: this.modelValueCheckboxLocal,
				indeterminate: this.isCheckboxIndeterminate,
				disabled: this.isCheckboxDisabled,
				label: this.labelCheckbox,
				labelClass: "a_sr_only",
				isLabelTitle: !0,
				"onUpdate:modelValue": this.toggleCheckbox
			})]),
			this.columnsForRender,
			this.isActionColumnVisible && r(t, {
				disabledOptions: this.disabledOptions,
				isRowActionsStickyLocal: this.isRowActionsStickyLocal
			})
		])]);
	}
};
//#endregion
export { i as default };
