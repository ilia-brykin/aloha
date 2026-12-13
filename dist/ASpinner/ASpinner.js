import e from "../ATranslation/compositionAPI/AriaLabelAPI.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import n from "./compositionAPI/ClassAPI.js";
import { h as r } from "vue";
//#region src/ASpinner/ASpinner.js
var i = {
	name: "ASpinner",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "ASpinner",
				propName: "ariaLabel",
				defaultValue: "_A_SPINNER_LOADING_"
			})
		},
		extra: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "ASpinner",
				propName: "extra"
			})
		},
		safeHtml: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASpinner",
				propName: "safeHtml",
				defaultValue: ""
			})
		},
		size: {
			type: [String, Number],
			required: !1,
			default: () => t({
				componentName: "ASpinner",
				propName: "size"
			}),
			validator: (e) => [
				"1",
				"2",
				"3",
				"4",
				"5",
				"6",
				"7"
			].indexOf(`${e}`) !== -1
		},
		tag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASpinner",
				propName: "tag",
				defaultValue: "span"
			})
		}
	},
	setup(t) {
		let { ariaLabelAttributes: r } = e(t), { classSize: i } = n(t);
		return {
			ariaLabelAttributes: r,
			classSize: i
		};
	},
	render() {
		return r(this.tag, {
			class: ["a_spinner", this.classSize],
			role: "status",
			innerHTML: this.safeHtml,
			...this.ariaLabelAttributes
		});
	}
};
//#endregion
export { i as default };
