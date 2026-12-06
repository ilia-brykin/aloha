import e from "../../ui/AForm/AForm.js";
import t from "./compositionAPI/DataAPI.js";
import { computed as n, h as r } from "vue";
//#region src/ATableForm/ATableFormCellList/ATableFormCellList.js
function i(e, t) {
	return e?.some((e) => e?.id === t || i(e?.children, t)) || !1;
}
var a = {
	name: "ATableFormCellList",
	props: {
		columns: {
			type: Array,
			required: !0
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
		}
	},
	emits: ["updateRowData"],
	setup(e) {
		let { dataForm: r } = t(e);
		return {
			dataForm: r,
			rowDataLocal: n(() => e.rowData || e.row)
		};
	},
	methods: { updateRowData({ fullModel: e, id: t, item: n, model: r }) {
		let a = this.columns.find((e) => e.id === t || i(e.formElement?.children, t));
		this.$emit("updateRowData", {
			column: a,
			columnId: t,
			fullModel: e,
			id: t,
			item: n,
			model: r
		});
	} },
	render() {
		return r("td", { class: [
			"a_table_form__cell",
			"a_table_form__cell_td",
			"a_table_form__cell_list"
		] }, [r(e, {
			data: this.dataForm,
			errors: this.errors,
			idPrefix: this.id,
			modelValue: this.rowDataLocal,
			readonly: this.isFooter || !this.isEditable,
			showErrors: !0,
			showRequiredText: !1,
			tag: "div",
			useFlatErrors: !0,
			useFlatModel: !0,
			onChange: this.updateRowData
		}, this.$slots)]);
	}
};
//#endregion
export { a as default };
