import e from "../../ATranslation/ATranslation.js";
import t from "../compositionAPI/StylesAPI.js";
import { h as n } from "vue";
//#region src/ATableForm/ATableFormTh/ATableFormTh.js
var r = {
	name: "ATableFormTh",
	props: {
		column: {
			type: Object,
			required: !0
		},
		columnStyle: {
			type: Object,
			required: !1,
			default: void 0
		},
		isEditable: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	setup(e) {
		let { columnStyles: n } = t({ column: e.column });
		return { columnStyles: n };
	},
	render() {
		return n("th", {
			class: [
				"a_table_form__cell",
				"a_table_form__cell_th",
				this.column.class
			],
			style: [this.columnStyles, this.columnStyle]
		}, [this.column.slotHeader && this.$slots[this.column.slotHeader] ? this.$slots[this.column.slotHeader]({
			column: this.column,
			isEditable: this.isEditable
		}) : this.column.label && n(e, {
			html: this.column.label,
			tag: "span"
		}), this.isEditable && this.column.formElement?.required && n("span", { class: "a_label__required" }, "*")]);
	}
};
//#endregion
export { r as default };
