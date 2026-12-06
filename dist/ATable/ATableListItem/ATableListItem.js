import e from "../../ATranslation/ATranslation.js";
import t from "../ATableTd/compositionAPI/LinkAPI.js";
import n from "../ATableTd/compositionAPI/SlotAPI.js";
import r from "../ATableTd/compositionAPI/TextAPI.js";
import { h as i, resolveComponent as a } from "vue";
//#region src/ATable/ATableListItem/ATableListItem.js
var o = {
	name: "ATableListItem",
	inject: ["rowsLocalAll"],
	props: {
		column: {
			type: Object,
			required: !0
		},
		columnIndex: {
			type: Number,
			required: !0
		},
		row: {
			type: Object,
			required: !0
		},
		rowIndex: {
			type: Number,
			required: !0
		},
		isFooter: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let { classForLink: i, isLink: a, toLocal: o } = t(e), { hasSlot: s, slotName: c } = n(e), { textOrHtmlRender: l } = r(e);
		return {
			classForLink: i,
			hasSlot: s,
			isLink: a,
			slotName: c,
			textOrHtmlRender: l,
			toLocal: o
		};
	},
	render() {
		return [i(e, {
			text: this.column.label,
			tag: "dt"
		}), i("dd", null, this.hasSlot && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			column: this.column,
			columnIndex: this.columnIndex,
			row: this.row,
			rowIndex: this.rowIndex,
			rows: this.rowsLocalAll
		}) : this.isLink && this.toLocal ? [i(a("RouterLink"), {
			class: [
				this.column.class,
				this.classForLink,
				this.column.classRow
			],
			to: this.toLocal
		}, () => [this.textOrHtmlRender])] : [this.textOrHtmlRender])];
	}
};
//#endregion
export { o as default };
