import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as n, renderSkeleton as r } from "../ASkeleton/utils/renderSkeleton.js";
import i from "../ASpinner/ASpinner.js";
import a from "./compositionAPI/ClassAPI.js";
import { h as o } from "vue";
//#region src/ACloak/ACloak.js
var s = {
	name: "ACloak",
	props: {
		align: {
			type: String,
			required: !1,
			default: () => t({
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
			default: () => t({
				componentName: "ACloak",
				propName: "extra"
			})
		},
		size: {
			type: [String, Number],
			required: !1,
			default: () => t({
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
			default: () => t({
				componentName: "ACloak",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		spinnerClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "ACloak",
				propName: "spinnerClass",
				defaultValue: "a_spinner"
			})
		},
		spinnerSafeHtml: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACloak",
				propName: "spinnerSafeHtml",
				defaultValue: t({
					componentName: "ASpinner",
					propName: "safeHtml",
					defaultValue: ""
				})
			})
		},
		spinnerTag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACloak",
				propName: "spinnerTag",
				defaultValue: t({
					componentName: "ASpinner",
					propName: "tag",
					defaultValue: "span"
				})
			})
		},
		tag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACloak",
				propName: "tag",
				defaultValue: "div"
			})
		},
		text: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACloak",
				propName: "text",
				defaultValue: "_A_CLOAK_LOADING_"
			})
		},
		textAlign: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACloak",
				propName: "textAlign",
				defaultValue: "right"
			}),
			validator: (e) => ["left", "right"].indexOf(e) !== -1
		}
	},
	setup(e) {
		let { classAlign: t, classForBox: n, classTextSize: r } = a(e);
		return {
			classAlign: t,
			classForBox: n,
			classTextSize: r
		};
	},
	render() {
		if (n(this.skeleton)) return r(this.skeleton, {
			title: !1,
			rows: 1,
			text: this.text,
			extra: this.extra
		});
		let t = this.textAlign === "left", a = o(e, {
			alwaysTranslate: this.alwaysTranslate,
			tag: "span",
			class: [
				"a_cloak__text",
				t ? "a_cloak__text_left" : "a_cloak__text_right",
				this.classTextSize
			],
			text: this.text,
			extra: this.extra
		});
		return o(this.tag, {
			role: "status",
			class: this.classAlign
		}, [o("div", { class: ["a_cloak__box", this.classForBox] }, [
			t ? a : "",
			o(i, {
				alwaysTranslate: this.alwaysTranslate,
				class: ["a_cloak__spinner", this.spinnerClass],
				"aria-hidden": "true",
				safeHtml: this.spinnerSafeHtml,
				size: this.size,
				tag: this.spinnerTag
			}),
			t ? "" : a
		])]);
	}
};
//#endregion
export { s as default };
