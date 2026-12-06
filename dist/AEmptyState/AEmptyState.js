import e from "../AIcon/AIcon.js";
import t from "../ATranslation/ATranslation.js";
import { getPropDefault as n } from "../plugins/AComponentsPlugin.js";
import { h as r } from "vue";
//#region src/AEmptyState/AEmptyState.js
var i = {
	name: "AEmptyState",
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
		headerTag: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "AEmptyState",
				propName: "headerTag",
				defaultValue: "p"
			})
		},
		headerText: {
			type: String,
			required: !1,
			default: void 0
		},
		icon: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "AEmptyState",
				propName: "icon"
			})
		},
		text: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	render() {
		let n = this.$slots.default?.();
		return r("div", { class: "a_empty_state" }, [
			(this.$slots.icon || this.icon) && r("div", {
				class: "a_empty_state__icon",
				"aria-hidden": "true"
			}, this.$slots.icon ? this.$slots.icon() : [r(e, { icon: this.icon })]),
			this.headerText && r(t, {
				class: "a_empty_state__title",
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				tag: this.headerTag,
				text: this.headerText
			}),
			this.text && r(t, {
				class: "a_empty_state__text",
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				tag: "p",
				text: this.text
			}),
			n?.length && r("div", { class: "a_empty_state__actions" }, n)
		]);
	}
};
//#endregion
export { i as default };
