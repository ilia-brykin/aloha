import e from "../../ATranslation/ATranslation.js";
import { h as t } from "vue";
//#region src/ui/AFormHelpText/AFormHelpText.js
var n = {
	name: "AFormHelpText",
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
		}
	},
	render() {
		return this.html && t(e, {
			id: this.id,
			alwaysTranslate: this.alwaysTranslate,
			class: "a_form_element__help_text",
			html: this.html,
			hideWithoutTranslation: this.hideWithoutTranslation,
			extra: this.extra
		});
	}
};
//#endregion
export { n as default };
