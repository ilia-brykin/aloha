import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { h as n } from "vue";
import { isNil as r } from "lodash-es";
//#region src/ABadge/ABadge.js
var i = [
	"top-end",
	"top-start",
	"bottom-end",
	"bottom-start"
], a = {
	name: "ABadge",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		color: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "color"
			})
		},
		count: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		isDot: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "isDot",
				defaultValue: !1
			})
		},
		isPill: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "isPill",
				defaultValue: !1
			})
		},
		max: {
			type: Number,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "max",
				defaultValue: 99
			})
		},
		placement: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "placement",
				defaultValue: "top-end"
			}),
			validator: (e) => i.includes(e)
		},
		showZero: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "showZero",
				defaultValue: !1
			})
		},
		tag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ABadge",
				propName: "tag",
				defaultValue: "span"
			})
		},
		text: {
			type: String,
			required: !1,
			default: void 0
		},
		textScreenReader: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	computed: {
		countNumber() {
			if (r(this.count) || this.count === "") return;
			let e = Number(this.count);
			return Number.isNaN(e) ? void 0 : e;
		},
		label() {
			if (!this.isDot) return !r(this.text) && this.text !== "" ? this.text : this.countNumber === void 0 ? r(this.count) || this.count === "" ? void 0 : `${this.count}` : this.countNumber > this.max ? `${this.max}+` : `${this.countNumber}`;
		},
		isVisible() {
			return this.isDot ? !0 : this.countNumber === 0 && r(this.text) && !this.showZero ? !1 : this.label !== void 0;
		},
		extraLocal() {
			return {
				count: this.countNumber ?? this.count,
				...this.extra
			};
		}
	},
	render() {
		let t = this.$slots.default?.(), r = this.isVisible ? n(this.tag, { class: ["a_badge", {
			[`a_badge_${this.color}`]: this.color,
			a_badge_dot: this.isDot,
			a_pill_rounded: this.isPill || this.isDot,
			a_badge_floating: !!t,
			[`a_badge_floating_${this.placement}`]: !!t
		}] }, this.$slots.badge ? this.$slots.badge({
			label: this.label,
			count: this.countNumber
		}) : [this.label !== void 0 && n(e, {
			alwaysTranslate: this.alwaysTranslate,
			"aria-hidden": this.textScreenReader ? "true" : void 0,
			extra: this.extraLocal,
			tag: "span",
			text: this.label
		}), this.textScreenReader && n(e, {
			alwaysTranslate: this.alwaysTranslate,
			class: "a_sr_only",
			extra: this.extraLocal,
			tag: "span",
			text: this.textScreenReader
		})]) : void 0;
		return t ? n("span", { class: "a_badge_wrapper" }, [t, r]) : r || null;
	}
};
//#endregion
export { a as default };
