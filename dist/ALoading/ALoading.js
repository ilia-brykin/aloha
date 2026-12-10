import e from "../ATranslation/ATranslation.js";
import t from "../ACloak/compositionAPI/ClassAPI.js";
import n from "../ASpinner/ASpinner.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as i, renderSkeleton as a } from "../ASkeleton/utils/renderSkeleton.js";
import { h as o } from "vue";
// src/ALoading/ALoading.js
var s = {
	name: "ALoading",
	inheritAttrs: !1,
	props: {
		align: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ALoading",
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
				componentName: "ALoading",
				propName: "extra"
			})
		},
		isLoading: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => r({
				componentName: "ALoading",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		size: {
			type: [String, Number],
			required: !1,
			default: () => r({
				componentName: "ALoading",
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
		spinnerClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		spinnerSafeHtml: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ALoading",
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
				componentName: "ALoading",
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
				componentName: "ALoading",
				propName: "tag",
				defaultValue: "div"
			})
		},
		text: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ALoading",
				propName: "text",
				defaultValue: "_A_LOADING_LOADING_"
			})
		},
		textAlign: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ALoading",
				propName: "textAlign",
				defaultValue: "right"
			}),
			validator: (e) => ["left", "right"].indexOf(e) !== -1
		}
	},
	setup(e) {
		let { classAlign: n, classForBox: r, classTextSize: i } = t(e);
		return {
			classAlign: n,
			classForBox: r,
			classTextSize: i
		};
	},
	render() {
		if (this.isLoading && i(this.skeleton)) return a(this.skeleton, {
			title: !1,
			rows: 3,
			text: this.text,
			extra: this.extra
		});
		let t = this.textAlign === "left", r = o(e, {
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
		return [this.$slots.default && this.$slots.default(), this.isLoading && o(this.tag, {
			...this.$attrs,
			role: "status",
			tabindex: -1,
			class: ["a_loading", this.classAlign]
		}, [o("div", { class: ["a_cloak__box", this.classForBox] }, [
			t ? r : "",
			o(n, {
				alwaysTranslate: this.alwaysTranslate,
				class: ["a_cloak__spinner", this.spinnerClass],
				"aria-hidden": "true",
				safeHtml: this.spinnerSafeHtml,
				size: this.size,
				tag: this.spinnerTag
			}),
			t ? "" : r
		])])];
	}
};
export { s as default };
