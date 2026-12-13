import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import n from "../ASkeleton/ASkeleton.js";
import { getSkeletonProps as r } from "../ASkeleton/utils/renderSkeleton.js";
import i from "../ASpinner/ASpinner.js";
import a from "../ALink/ALink.js";
import o from "./compositionAPI/ClickAPI.js";
import s from "./compositionAPI/InteractionAPI.js";
import c from "./compositionAPI/KeyboardAPI.js";
import { hasContent as l } from "../utils/utilsVNode.js";
import { h as u, mergeProps as d } from "vue";
//#region src/ACard/ACard.js
var f = {
	name: "ACard",
	inheritAttrs: !1,
	props: {
		actionsClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "actionsClass"
			})
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		bodyClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "bodyClass"
			})
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		footerClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "footerClass"
			})
		},
		headerClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "headerClass"
			})
		},
		headerTag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "headerTag",
				defaultValue: "p"
			})
		},
		headerText: {
			type: String,
			required: !1,
			default: void 0
		},
		href: {
			type: String,
			required: !1,
			default: void 0
		},
		isDisabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDivided: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "isDivided",
				defaultValue: !0
			})
		},
		isLoading: {
			type: Boolean,
			required: !1,
			default: !1
		},
		linkText: {
			type: String,
			required: !1,
			default: void 0
		},
		loadingText: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "loadingText",
				defaultValue: "_A_LOADING_LOADING_"
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "skeleton",
				defaultValue: !0
			})
		},
		tag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACard",
				propName: "tag",
				defaultValue: "div"
			})
		},
		target: {
			type: String,
			required: !1,
			default: void 0
		},
		to: {
			type: [String, Object],
			required: !1,
			default: void 0
		}
	},
	emits: ["click"],
	setup(e, t) {
		let { blockInteraction: n, isBlocked: r } = s(e), { onClick: i, onClickCapture: a } = o(e, t, {
			blockInteraction: n,
			isBlocked: r
		}), { onBlur: l, onKeydown: u, onKeyup: d } = c(e, { isBlocked: r });
		return {
			blockInteraction: n,
			isBlocked: r,
			onBlur: l,
			onClick: i,
			onClickCapture: a,
			onKeydown: u,
			onKeyup: d
		};
	},
	render() {
		let t = this.$slots.header?.(), o = this.$slots.actions?.(), s = this.$slots.default?.(), c = this.$slots.footer?.(), f = l(t), p = l(o), m = l(s) || this.isLoading, h = l(c), g = !!(this.to || this.href), _ = this.linkText || this.headerText || this.$attrs["aria-label"] || this.href || (typeof this.to == "string" ? this.to : this.to?.path || this.to?.name), v = this.isBlocked, y = { ...this.$attrs }, b = y.tabindex !== void 0 && y.tabindex !== null && Number.isFinite(Number(y.tabindex)), x = b || this.tag === "button";
		g && delete y.tabindex;
		let S = () => this.skeleton ? u(n, {
			title: !1,
			rows: 3,
			text: this.loadingText,
			extra: this.extra,
			...r(this.skeleton),
			loading: !0
		}, this.$slots.skeleton ? { template: this.$slots.skeleton } : void 0) : u("div", { class: "a_card__loading" }, [u(i, {
			"aria-label": this.loadingText,
			alwaysTranslate: this.alwaysTranslate,
			extra: this.extra
		})]);
		return u(this.tag, {
			...d({
				class: ["a_card", {
					a_card_no_dividers: !this.isDivided,
					a_card_linked: g,
					a_card_interactive: (g || x) && !v
				}],
				role: !g && b && this.tag !== "button" ? "button" : void 0,
				type: this.tag === "button" ? "button" : void 0,
				onClickCapture: this.onClickCapture,
				onAuxclickCapture: this.blockInteraction,
				onClick: this.onClick,
				onKeydown: this.onKeydown,
				onKeyup: this.onKeyup,
				onBlur: this.onBlur
			}, y),
			tabindex: !g && v && x ? -1 : y.tabindex,
			disabled: this.tag === "button" && v ? !0 : void 0,
			"aria-busy": this.isLoading ? "true" : void 0,
			"aria-disabled": this.isDisabled ? "true" : void 0,
			inert: this.isDisabled || void 0
		}, [
			g && u(a, {
				classDefault: "a_card__link a_focus_ring",
				textClass: "a_sr_only",
				to: v ? void 0 : this.to,
				href: v || this.to ? void 0 : this.href,
				target: this.target,
				rel: this.target === "_blank" ? "noopener noreferrer" : void 0,
				disabled: v,
				tabindex: v ? -1 : this.$attrs.tabindex,
				text: _,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra
			}),
			(f || this.headerText || p) && u("div", { class: ["a_card__header a_d_flex a_align_items_center a_justify_content_between a_gap_3 a_flex_wrap", this.headerClass] }, [f ? u("div", { inert: this.isLoading || void 0 }, t) : this.headerText && u(e, {
				class: "a_card__title",
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				tag: this.headerTag,
				text: this.headerText
			}), p && u("div", {
				class: ["a_card__actions a_d_flex a_align_items_center a_gap_2 a_flex_wrap", this.actionsClass],
				inert: v || void 0
			}, o)]),
			m && u("div", { class: ["a_card__body", this.bodyClass] }, this.isLoading ? S() : s),
			h && u("div", {
				class: ["a_card__footer", this.footerClass],
				inert: v || void 0
			}, c)
		]);
	}
};
//#endregion
export { f as default };
