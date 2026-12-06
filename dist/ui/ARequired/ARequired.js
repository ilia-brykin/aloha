import e from "../../ATranslation/ATranslation.js";
import { h as t } from "vue";
//#region src/ui/ARequired/ARequired.js
var n = {
	name: "ARequired",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		text: {
			type: String,
			required: !1,
			default: "_A_REQUIRED_TEXT_"
		}
	},
	render() {
		return t(e, {
			alwaysTranslate: this.alwaysTranslate,
			class: "a_required",
			html: this.text
		});
	}
};
//#endregion
export { n as default };
