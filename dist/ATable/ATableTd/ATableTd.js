import e from "../../ATranslation/ATranslation.js";
import t from "../../AElement/AElement.js";
import n from "./compositionAPI/AttributesAPI.js";
import r from "./compositionAPI/LinkAPI.js";
import i from "./compositionAPI/SlotAPI.js";
import a from "./compositionAPI/TextAPI.js";
import { h as o, resolveComponent as s } from "vue";
//#region src/ATable/ATableTd/ATableTd.js
var c = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-caret-right-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z\"/>\n</svg>", l = {
	name: "ATableTd",
	props: {
		column: {
			type: Object,
			required: !0
		},
		columnIndex: {
			type: Number,
			required: !0
		},
		disabledPreview: {
			type: Boolean,
			required: !1
		},
		isFooter: {
			type: Boolean,
			required: !1
		},
		level: {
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
		showIconChildren: {
			type: Boolean,
			required: !1
		}
	},
	inject: ["isMobile", "rowsLocalAll"],
	setup(e) {
		let { attributesForTd: t } = n(e), { classForLink: o, isLink: s, toLocal: c } = r(e), { hasSlot: l, slotName: u } = i(e), { textOrHtmlRender: d } = a(e);
		return {
			attributesForTd: t,
			classForLink: o,
			hasSlot: l,
			isLink: s,
			slotName: u,
			textOrHtmlRender: d,
			toLocal: c
		};
	},
	render() {
		let n = o("div", this.attributesForTd, [o("div", { class: [
			"a_table__cell__child",
			this.column.class,
			this.column.classRow
		] }, [this.showIconChildren ? o(t, {
			"aria-hidden": !0,
			class: "a_table__row_level__icon",
			classDefault: "",
			iconLeft: c,
			type: "text"
		}) : "", this.hasSlot && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			column: this.column,
			columnIndex: this.columnIndex,
			level: this.level,
			row: this.row,
			rowIndex: this.rowIndex,
			rows: this.rowsLocalAll
		}) : this.isLink && this.toLocal ? o(s("RouterLink"), {
			class: [
				this.column.class,
				this.classForLink,
				this.column.classRow
			],
			to: this.toLocal
		}, () => [this.textOrHtmlRender]) : this.textOrHtmlRender])]);
		return this.isMobile ? [o(e, {
			html: this.column.label,
			tag: "dt"
		}), o("dd", {}, [n])] : n;
	}
};
//#endregion
export { l as default };
