import e from "../AElement/AElement.js";
import t from "../ATranslation/ATranslation.js";
import n from "../compositionAPI/AMobileAPI.js";
import r from "./compositionAPI/FloatingAPI.js";
import i from "./compositionAPI/FocusAPI.js";
import a from "../ATooltip/compositionAPI/PopperContainerAPI.js";
import o from "./compositionAPI/ToggleAPI.js";
import s from "../AIcon/Icons/Close.js";
import { getFloatingProps as c } from "../compositionAPI/AFloatingAPI.js";
import { getPropDefault as l } from "../plugins/AComponentsPlugin.js";
import { isDev as u } from "../utils/isDev.js";
import { Teleport as d, computed as f, h as p, inject as m, onBeforeUnmount as h, onMounted as g, onUpdated as _, provide as v, ref as y, toRef as ee, watch as b } from "vue";
import { isNil as x, uniqueId as S } from "lodash-es";
// src/APopover/APopover.js
var C = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => l({
		componentName: "APopover",
		propName: t,
		defaultValue: n
	})
}), w = {
	name: "APopover",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		buttonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		buttonClass: C([
			String,
			Object,
			Array
		], "buttonClass", "a_btn a_btn_secondary"),
		buttonIconLeft: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		buttonIconRight: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		buttonText: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		buttonTextScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		buttonTitle: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		closeDelay: C(Number, "closeDelay", 200),
		closeOnClickOutside: C(Boolean, "closeOnClickOutside", !0),
		closeOnFocusOut: C(Boolean, "closeOnFocusOut", !0),
		disabled: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		focusOnOpen: {
			type: String,
			required: !1,
			default: () => l({
				componentName: "APopover",
				propName: "focusOnOpen",
				defaultValue: "first"
			}),
			validator: (e) => [
				"first",
				"popover",
				"none"
			].indexOf(e) !== -1
		},
		arrowPadding: C([Number, Function], "arrowPadding", 8),
		...c({
			componentName: "APopover",
			floatingOffset: 8,
			floatingShift: {
				use: !0,
				padding: 8
			},
			placement: "bottom"
		}),
		hasArrow: C(Boolean, "hasArrow", !0),
		hasCloseButton: C(Boolean, "hasCloseButton", !0),
		header: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		headerTag: C(String, "headerTag", "div"),
		id: {
			type: String,
			required: !1,
			default: () => S("a_popover_")
		},
		inBody: C(Boolean, "inBody", !0),
		isBottomSheetOnMobile: C(Boolean, "isBottomSheetOnMobile", !0),
		modelValue: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		openDelay: C(Number, "openDelay", 100),
		popoverAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		popoverClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: "a_tooltip_container"
		},
		trigger: {
			type: String,
			required: !1,
			default: () => l({
				componentName: "APopover",
				propName: "trigger",
				defaultValue: "click"
			}),
			validator: (e) => ["click", "hover"].indexOf(e) !== -1
		},
		useEscape: C(Boolean, "useEscape", !0),
		zIndex: C([Number, String], "zIndex", void 0)
	},
	emits: [
		"close",
		"open",
		"update:modelValue"
	],
	setup(e, t) {
		let s = ee(e, "id"), c = y(void 0), l = y(void 0), d = y(void 0), p = y(!1), S = f(() => `${s.value}_button`), C = () => c.value?.$el || c.value || document.getElementById(S.value), { isMobileWidth: w } = n(), T = f(() => !!(e.isBottomSheetOnMobile && w.value)), E = f(() => `${s.value}_popover`), D = f(() => `${s.value}_header`), { addPopperContainerInBody: O, popperContainerIdSelector: k } = a(e), { placementCurrent: A, startFloating: j, stopFloating: M } = r(e, {
			arrowRef: d,
			getButtonElement: C,
			isSheet: T,
			onReferenceHidden: () => Y(),
			popoverRef: l
		}), { children: N, isFocusInside: P, onKeydownTab: F, onKeydownTrap: I, setFocusOnOpen: L, setFocusToButton: R } = i(e, {
			getButtonElement: C,
			popoverRef: l
		}), { close: z, initOpen: B, isOpen: V, onButtonClick: H, onFocusout: U, onMouseenter: W, onMouseleave: G, open: K, toggle: q } = o(e, t, {
			getButtonElement: C,
			isFocusInside: P,
			isSheet: T,
			popoverRef: l,
			setFocusOnOpen: L,
			setFocusToButton: R,
			startFloating: j,
			stopFloating: M
		}), J = () => z({ trigger: "close" });
		function Y() {
			let e = !!l.value?.contains(document.activeElement);
			z({ trigger: "referenceHidden" }), e && C()?.focus?.({ preventScroll: !0 });
		}
		let X = m("aPopover", void 0);
		v("aPopover", {
			addChild: (e) => N.add(e),
			removeChild: (e) => N.delete(e)
		}), X?.addChild(P), h(() => X?.removeChild(P)), b(T, () => {
			V.value && j();
		}, { flush: "post" });
		let Z = f(() => x(e.zIndex) ? void 0 : { "--a_popover_z_index": e.zIndex }), Q = (e) => e.tagName === "BUTTON" || e.tagName === "A" && e.hasAttribute("href"), te = (e) => {
			Q(e.currentTarget) || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), H());
		}, ne = f(() => ({
			id: S.value,
			"aria-controls": V.value ? E.value : void 0,
			"aria-expanded": V.value ? "true" : "false",
			"aria-haspopup": "dialog",
			onClick: H,
			onFocusout: U,
			onKeydown: te,
			onMouseenter: W,
			onMouseleave: G
		})), $ = () => {
			if (!t.slots.trigger) return;
			let e = document.getElementById(S.value);
			e && e.tagName !== "BUTTON" && !e.hasAttribute("data-a-popover-trigger") && (e.setAttribute("data-a-popover-trigger", ""), Q(e) ? u() && console.warn(`APopover "${s.value}": the trigger is a link, use a button (a link goes to another page).`) : (e.hasAttribute("role") || e.setAttribute("role", "button"), e.hasAttribute("tabindex") || e.setAttribute("tabindex", "0"), u() && console.warn(`APopover "${s.value}": the trigger <${e.tagName.toLowerCase()}> got role="button" and tabindex="0", use a <button>.`)));
		};
		return g(() => {
			p.value = !0, O({ className: "a_popup_container" }), B(), $();
		}), _($), t.expose({
			close: z,
			open: K,
			toggle: q
		}), {
			arrowRef: d,
			buttonId: S,
			buttonRef: c,
			closeByButton: J,
			headerId: D,
			isMounted: p,
			isOpen: V,
			isSheet: T,
			onButtonClick: H,
			onFocusout: U,
			onMouseenter: W,
			onMouseleave: G,
			onPopoverKeydown: (t) => {
				t.key === "Tab" && T.value ? I(t) : t.key === "Tab" && F(t, { close: () => {
					e.closeOnFocusOut && z({ trigger: "focusout" });
				} });
			},
			placementCurrent: A,
			popoverId: E,
			popoverRef: l,
			popperContainerIdSelector: k,
			triggerAttributes: ne,
			zIndexStyle: Z
		};
	},
	render() {
		let n = { close: this.closeByButton }, r = !!(this.header || this.$slots.header), i = this.buttonText || this.buttonTitle || this.$attrs["aria-label"] || this.$slots.button, a = this.$slots.trigger ? this.$slots.trigger({
			attributes: this.triggerAttributes,
			close: this.closeByButton,
			isOpen: this.isOpen
		}) : p(e, {
			ref: "buttonRef",
			...this.$attrs,
			id: this.buttonId,
			alwaysTranslate: this.alwaysTranslate,
			"aria-controls": this.isOpen ? this.popoverId : void 0,
			"aria-expanded": this.isOpen ? "true" : "false",
			"aria-haspopup": "dialog",
			class: this.buttonClass,
			disabled: this.disabled,
			extra: this.extra,
			iconLeft: this.buttonIconLeft,
			iconRight: this.buttonIconRight,
			text: this.buttonText,
			textScreenReader: this.buttonTextScreenReader ?? (i ? void 0 : "_A_POPOVER_BUTTON_"),
			title: this.buttonTitle,
			type: "button",
			...this.buttonAttributes,
			onClick: this.onButtonClick,
			onFocusout: this.onFocusout,
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave
		}, this.$slots.button ? { default: () => this.$slots.button() } : void 0);
		if (!this.isMounted || !this.isOpen) return [a, null];
		let o = p("div", {
			ref: "popoverRef",
			id: this.popoverId,
			role: "dialog",
			"aria-modal": this.isSheet ? "true" : void 0,
			"aria-labelledby": r ? this.headerId : this.buttonId,
			class: [
				"a_popover",
				{ a_popover_sheet: this.isSheet },
				this.popoverClass
			],
			"data-owner": this.id,
			"data-placement": this.isSheet ? void 0 : this.placementCurrent,
			style: this.zIndexStyle,
			tabindex: -1,
			...this.popoverAttributes,
			onFocusout: this.onFocusout,
			onKeydown: this.onPopoverKeydown,
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave
		}, [
			this.hasArrow && !this.isSheet ? p("div", {
				ref: "arrowRef",
				"aria-hidden": "true",
				class: "a_popover__arrow"
			}) : "",
			r || this.hasCloseButton ? p("div", { class: ["a_popover__header", { a_popover__header_empty: !r }] }, [r ? p(this.headerTag, {
				id: this.headerId,
				class: "a_popover__title"
			}, this.$slots.header ? this.$slots.header(n) : [p(t, {
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				html: this.header,
				tag: "span"
			})]) : "", this.hasCloseButton ? p(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn_close a_popover__close",
				iconLeft: s,
				textScreenReader: "_A_POPOVER_CLOSE_",
				title: "_A_POPOVER_CLOSE_",
				type: "button",
				onClick: this.closeByButton
			}) : ""]) : "",
			p("div", { class: "a_popover__body" }, this.$slots.default?.(n)),
			this.$slots.footer ? p("div", { class: "a_popover__footer" }, this.$slots.footer(n)) : ""
		]);
		return [a, p(d, {
			to: this.popperContainerIdSelector,
			disabled: !this.inBody && !this.isSheet
		}, [this.isSheet ? p("div", {
			"aria-hidden": "true",
			class: "a_popover__backdrop",
			style: this.zIndexStyle
		}) : null, o])];
	}
};
export { w as default };
