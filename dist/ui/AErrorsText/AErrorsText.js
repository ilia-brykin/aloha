import e from "../../ATranslation/ATranslation.js";
import { computed as t, h as n, toRef as r } from "vue";
import { isString as i } from "lodash-es";
//#region src/ui/AErrorsText/AErrorsText.js
var a = {
	name: "AErrorsText",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !0
		}
	},
	setup(e) {
		let n = r(e, "errors");
		return { errorsLocal: t(() => i(n.value) ? [n.value] : n.value) };
	},
	render() {
		return n("ul", {
			id: this.id,
			class: ["a_form_element__invalid_text", this.errorsClass]
		}, [this.errorsLocal.map((t) => n(e, {
			tag: "li",
			html: t
		}))]);
	}
};
//#endregion
export { a as default };
