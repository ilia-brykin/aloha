import e from "../ASpinner/ASpinner.js";
import t from "../ATranslation/ATranslation.js";
import n from "./compositionAPI/ClassAPI.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as i, renderSkeleton as a } from "../ASkeleton/utils/renderSkeleton.js";
import { h as o } from "vue";
// src/ACloak/ACloak.js
var s = {
	name: "ACloak",
	props: {
		align: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "align",
				defaultValue: "center"
			}),
			validator: (e) => [
				"left",
				"center",
				"right"
			].indexOf(e) !== -1
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "extra"
			})
		},
		size: {
			type: [String, Number],
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "size",
				defaultValue: 6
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
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		spinnerClass: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "spinnerClass",
				defaultValue: "a_spinner"
			})
		},
		spinnerSafeHtml: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "spinnerSafeHtml",
				defaultValue: r({
					componentName: "ASpinner",
					propName: "safeHtml",
					defaultValue: ""
				})
			})
		},
		spinnerTag: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "spinnerTag",
				defaultValue: r({
					componentName: "ASpinner",
					propName: "tag",
					defaultValue: "span"
				})
			})
		},
		tag: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "tag",
				defaultValue: "div"
			})
		},
		text: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "text",
				defaultValue: "_A_CLOAK_LOADING_"
			})
		},
		textAlign: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ACloak",
				propName: "textAlign",
				defaultValue: "right"
			}),
			validator: (e) => ["left", "right"].indexOf(e) !== -1
		}
	},
	setup(e) {
		let { classAlign: t, classForBox: r, classTextSize: i } = n(e);
		return {
			classAlign: t,
			classForBox: r,
			classTextSize: i
		};
	},
	render() {
		if (i(this.skeleton)) return a(this.skeleton, {
			title: !1,
			rows: 1,
			text: this.text,
			extra: this.extra
		});
		let n = this.textAlign === "left", r = o(t, {
			alwaysTranslate: this.alwaysTranslate,
			tag: "span",
			class: [
				"a_cloak__text",
				n ? "a_cloak__text_left" : "a_cloak__text_right",
				this.classTextSize
			],
			text: this.text,
			extra: this.extra
		});
		return o(this.tag, {
			role: "status",
			class: this.classAlign
		}, [o("div", { class: ["a_cloak__box", this.classForBox] }, [
			n ? r : "",
			o(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: ["a_cloak__spinner", this.spinnerClass],
				"aria-hidden": "true",
				safeHtml: this.spinnerSafeHtml,
				size: this.size,
				tag: this.spinnerTag
			}),
			n ? "" : r
		])]);
	}
};
export { s as default };
