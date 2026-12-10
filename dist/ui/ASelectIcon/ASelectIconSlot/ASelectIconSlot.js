import e from "../../../AIcon/AIcon.js";
import t from "../../../directives/ASafeHtml.js";
import { h as n, withDirectives as r } from "vue";
// src/ui/ASelectIcon/ASelectIconSlot/ASelectIconSlot.js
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
		return n("span", null, [n(e, { icon: this.icon }), this.inDropdown ? r(n("span", { class: "a_ml_2" }), [[t, this.labelFiltered]]) : n("span", { class: "a_ml_2" }, this.label)]);
	}
};
export { i as default };
