import e from "../../ATranslation/ATranslation.js";
import { h as t } from "vue";
//#region src/ui/AFormLabelDescription/AFormLabelDescription.js
var n = {
	name: "AFormLabelDescription",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hideWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		html: {
			type: [String, Number],
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		isLabelFloat: {
			type: Boolean,
			required: !1
		}
	},
	render() {
		return !this.isLabelFloat && this.html ? t(e, {
			id: this.id,
			alwaysTranslate: this.alwaysTranslate,
			class: "a_form_element__label_description",
			html: this.html,
			hideWithoutTranslation: this.hideWithoutTranslation,
			extra: this.extra
		}) : "";
	}
};
//#endregion
export { n as default };
