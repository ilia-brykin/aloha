import e from "./compositionAPI/AttributesAPI.js";
import t from "./compositionAPI/SelectAPI.js";
import { h as n } from "vue";
//#region src/ui/ADatepicker/panel/APanelYearItem/APanelYearItem.js
var r = {
	name: "APanelYearItem",
	props: {
		isDisabled: {
			type: Function,
			required: !0
		},
		prefixForId: {
			type: String,
			required: !0
		},
		year: {
			type: Number,
			required: !0
		},
		yearFromValue: {
			type: Number,
			required: !1,
			default: void 0
		},
		yearIndex: {
			type: Number,
			required: !0
		}
	},
	emits: ["selectYear"],
	setup(n, r) {
		let { ariaSelected: i, idForList: a, isDisabledLocal: o, isYearActive: s } = e(n), { keypress: c, selectYearLocal: l } = t(n, r, { isDisabledLocal: o });
		return {
			ariaSelected: i,
			idForList: a,
			isDisabledLocal: o,
			isYearActive: s,
			keypress: c,
			selectYearLocal: l
		};
	},
	render() {
		return n("li", {
			id: this.idForList,
			class: ["cell", {
				actived: this.isYearActive,
				disabled: this.isDisabledLocal
			}],
			role: "option",
			tabindex: -1,
			"aria-selected": this.ariaSelected,
			onClick: this.selectYearLocal,
			onKeypress: this.keypress
		}, this.year);
	}
};
//#endregion
export { r as default };
