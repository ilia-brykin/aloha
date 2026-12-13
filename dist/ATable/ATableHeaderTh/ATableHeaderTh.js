import e from "../../ATranslation/ATranslation.js";
import t from "../../AButton/AButton.js";
import n from "../compositionAPI/DragAndDropChildAPI.js";
import r from "./compositionAPI/AttributesAPI.js";
import i from "../compositionAPI/ColumnStylesAPI.js";
import a from "./compositionAPI/SortAPI.js";
import { h as o } from "vue";
//#region src/ATable/ATableHeaderTh/ATableHeaderTh.js
var s = {
	name: "ATableHeaderTh",
	props: {
		column: {
			type: Object,
			required: !0
		},
		columnGroupNames: {
			type: Array,
			required: !1,
			default: void 0
		},
		columnIndex: {
			type: Number,
			required: !0
		},
		columnIndexDraggable: {
			type: Number,
			required: !1,
			default: -1
		},
		disabledSort: {
			type: Boolean,
			required: !1
		},
		hasMultipleActions: {
			type: Boolean,
			required: !0
		},
		isSortingMultiColumn: {
			type: Boolean,
			required: !1
		},
		modelSort: {
			type: Array,
			required: !1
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
	emits: [
		"dragendParent",
		"dragstartParent",
		"dragenterParent",
		"dragleaveParent"
	],
	inject: [
		"changeModelSort",
		"isColumnsDnd",
		"isLoadingOptions",
		"isLoadingTable"
	],
	setup(e, t) {
		let { columnsStyles: o } = i(e), { attributesForRoot: s, isLocked: c, root: l } = n(e, t, {
			classOverString: "a_table__th_over",
			inDropdown: !1
		}), { ariaSort: u, attributesForButtonSort: d, columnTextScreenReaderId: f, iconsSortable: p, isSortable: m, isSorting: h, sequenceNumberSort: g, titlesSort: _ } = a(e), { attributesForTh: v, titlesLocal: y } = r(e, {
			ariaSort: u,
			attributesForRoot: s,
			columnsStyles: o,
			isLocked: c,
			isSorting: h,
			titlesSort: _
		});
		return {
			attributesForButtonSort: d,
			attributesForTh: v,
			columnTextScreenReaderId: f,
			columnsStyles: o,
			iconsSortable: p,
			isSortable: m,
			root: l,
			sequenceNumberSort: g,
			titlesLocal: y,
			titlesSort: _
		};
	},
	render() {
		return o("div", this.attributesForTh, [o("div", { class: ["a_table__cell__child"] }, [
			this.columnGroupNames && o(e, {
				html: this.columnGroupNames,
				tag: "span",
				class: "a_sr_only"
			}),
			o(e, {
				id: this.columnTextScreenReaderId,
				text: this.titlesLocal,
				tag: "span",
				class: "a_sr_only",
				"aria-hidden": !0
			}),
			o(t, {
				class: [
					"a_table__th__btn",
					this.column.class,
					this.column.classHeader,
					{
						"a_btn a_btn_link a_table__th__btn_sort": this.isSortable,
						a_table__th__btn_sequence: this.sequenceNumberSort
					}
				],
				iconLeft: this.column.icon,
				iconClass: "a_table__th__icon",
				extra: this.column.extra,
				title: this.titlesLocal,
				textScreenReader: this.column.textScreenReader || void 0,
				...this.attributesForButtonSort
			}, () => [this.column.headerSlot && this.$slots[this.column.headerSlot] ? this.$slots[this.column.headerSlot]({
				column: this.column,
				columnIndex: this.columnIndex
			}) : this.column.label && o(e, {
				html: this.column.label,
				tag: "span",
				extra: this.column.extra,
				class: "a_table__th__text a_element__ml_0",
				"aria-hidden": !!this.column.textScreenReader
			}), this.isSortable && o("span", { class: "a_table__th__sort__box a_element__ml_0" }, [this.sequenceNumberSort && o("span", { class: ["a_table__th__sort__sequence_num", this.sortingSequenceNumberClass] }, this.sequenceNumberSort), o("span", { class: "a_table__th__sort__icons" }, [...this.iconsSortable])])])
		])]);
	}
};
//#endregion
export { s as default };
