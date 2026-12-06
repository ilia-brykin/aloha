import e from "./compositionAPI/AriaLabelHiddenAPI.js";
import t from "./compositionAPI/ClassAPI.js";
import n from "./compositionAPI/IconAPI.js";
import r from "../directives/ASafeHtml.js";
import { h as i, withDirectives as a } from "vue";
//#region src/AIcon/AIcon.js
var o = {
	name: "AIcon",
	props: {
		ariLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		icon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		iconTag: {
			type: String,
			required: !1,
			default: "i"
		},
		isSaveHtml: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(r) {
		let { attributesAriaLabelHidden: i } = e(r), { hasIcon: a, iconSvg: o, isIconSvg: s } = n(r), { iconClass: c } = t(r, { isIconSvg: s });
		return {
			attributesAriaLabelHidden: i,
			hasIcon: a,
			iconClass: c,
			iconSvg: o
		};
	},
	render() {
		if (this.hasIcon) return this.isSaveHtml ? i(this.iconTag, {
			class: ["a_icon", this.iconClass],
			innerHTML: this.iconSvg,
			...this.attributesAriaLabelHidden
		}) : a(i(this.iconTag, {
			class: ["a_icon", this.iconClass],
			...this.attributesAriaLabelHidden
		}), [[r, this.iconSvg]]);
	}
};
//#endregion
export { o as default };
