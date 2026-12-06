import e from "../../../directives/ASafeHtml.js";
import t from "../../../AIcon/AIcon.js";
import { h as n, withDirectives as r } from "vue";
//#region src/ui/ASelectIcon/ASelectIconSlot/ASelectIconSlot.js
var i = {
	name: "ASelectIconSlot",
	inheritAttrs: !1,
	props: {
		inDropdown: {
			type: Boolean,
			required: !0
		},
		icon: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !1,
			default: void 0
		},
		labelFiltered: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	render() {
		return n("span", null, [n(t, { icon: this.icon }), this.inDropdown ? r(n("span", { class: "a_ml_2" }), [[e, this.labelFiltered]]) : n("span", { class: "a_ml_2" }, this.label)]);
	}
};
//#endregion
export { i as default };
