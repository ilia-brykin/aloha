import e from "../../ui/AFormElement/AFormElement.js";
import t from "./compositionAPI/DisabledAPI.js";
import n from "./compositionAPI/ReadonlyAPI.js";
import r from "./compositionAPI/SlotAPI.js";
import i from "../compositionAPI/StylesAPI.js";
import a from "../utils/getFormElement.js";
import { computed as o, h as s } from "vue";
import { get as c } from "lodash-es";
//#region src/ATableForm/ATableFormCell/ATableFormCell.js
var l = {
	name: "ATableFormCell",
	props: {
		column: {
			type: Object,
			required: !0
		},
		columnIndex: {
			type: Number,
			required: !0
		},
		columnStyle: {
			type: Object,
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		errors: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		id: {
			type: String,
			required: !0
		},
		isCreateMode: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isEditMode: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isEditable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isFooter: {
			type: Boolean,
			required: !1,
			default: !1
		},
		row: {
			type: Object,
			required: !0
		},
		rowData: {
			type: Object,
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
		tag: {
			type: String,
			required: !1,
			default: "td"
		}
	},
	emits: ["updateRowData"],
	setup(e) {
		let s = o(() => e.rowData || e.row), c = o(() => a({
			column: e.column,
			columnIndex: e.columnIndex,
			isCreateMode: e.isCreateMode,
			isEditMode: e.isEditMode,
			row: e.row,
			rowData: s.value,
			rowIndex: e.rowIndex,
			rows: e.rows
		})), { columnStyles: l } = i({ column: e.column }), { readonlyLocal: u } = n(e, { formElement: c }), { disabledLocal: d } = t(e, { formElement: c }), { hasSlot: f, hasSlotAfter: p, slotName: m, slotNameAfter: h } = r(e);
		return {
			columnStyles: l,
			disabledLocal: d,
			formElementLocal: c,
			hasSlot: f,
			hasSlotAfter: p,
			readonlyLocal: u,
			rowDataLocal: s,
			slotName: m,
			slotNameAfter: h
		};
	},
	methods: { updateRowData({ id: e, item: t, model: n }) {
		this.$emit("updateRowData", {
			column: this.column,
			columnId: this.column.id,
			id: e,
			item: t,
			model: n,
			value: n
		});
	} },
	render() {
		let { type: t = "text", ...n } = this.formElementLocal, r = {
			change: this.updateRowData,
			column: this.column,
			columnIndex: this.columnIndex,
			errorIcon: this.errorIcon,
			errors: this.errors,
			id: this.id,
			isCreateMode: this.isCreateMode,
			isEditMode: this.isEditMode,
			isFooter: this.isFooter,
			modelValue: c(this.rowDataLocal, this.column.id),
			row: this.row,
			rowIndex: this.rowIndex,
			rows: this.rows
		};
		return s(this.tag, {
			class: [
				"a_table_form__cell",
				`a_table_form__cell_${this.tag}`,
				this.column.class,
				this.isFooter ? this.column.classFooter : this.column.classRow
			],
			"data-column-id": this.column.id,
			style: [this.columnStyles, this.columnStyle]
		}, [this.hasSlot && this.$slots[this.slotName] ? this.$slots[this.slotName](r) : s(e, {
			id: this.column.id,
			errorIcon: this.errorIcon,
			idPrefix: this.id,
			...n,
			change: this.updateRowData,
			disabled: this.disabledLocal,
			errors: c(this.errors, this.column.id),
			errorsClass: "a_sr_only",
			modelValue: c(this.rowDataLocal, this.column.id),
			readonly: this.readonlyLocal,
			type: t
		}), this.hasSlotAfter && this.$slots[this.slotNameAfter] ? this.$slots[this.slotNameAfter](r) : null]);
	}
};
//#endregion
export { l as default };
