import e from "../compositionAPI/AMobileAPI.js";
import t from "../ATranslation/ATranslation.js";
import { isDev as n } from "../utils/isDev.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import i from "../ATooltip/compositionAPI/PopperContainerAPI.js";
import a from "../const/placements.js";
import o from "../AElement/AElement.js";
import s from "../AIcon/Icons/Close.js";
import c from "./compositionAPI/FloatingAPI.js";
import l from "./compositionAPI/FocusAPI.js";
import u from "./compositionAPI/ToggleAPI.js";
import { Teleport as d, computed as f, h as p, inject as m, onBeforeUnmount as h, onMounted as g, onUpdated as _, provide as v, ref as y, toRef as b, watch as x } from "vue";
import { isNil as S, uniqueId as C } from "lodash-es";
//#region src/APopover/APopover.js
var w = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => r({
		componentName: "APopover",
		propName: t,
		defaultValue: n
	})
}), T = {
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
		buttonClass: w([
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
		closeDelay: w(Number, "closeDelay", 200),
		closeOnClickOutside: w(Boolean, "closeOnClickOutside", !0),
		closeOnFocusOut: w(Boolean, "closeOnFocusOut", !0),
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
			default: () => r({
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
		hasArrow: w(Boolean, "hasArrow", !0),
		hasCloseButton: w(Boolean, "hasCloseButton", !0),
		header: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		headerTag: w(String, "headerTag", "div"),
		id: {
			type: String,
			required: !1,
			default: () => C("a_popover_")
		},
		inBody: w(Boolean, "inBody", !0),
		isCloseByButtonInvisibleInViewport: w(Boolean, "isCloseByButtonInvisibleInViewport", !0),
		isBottomSheetOnMobile: w(Boolean, "isBottomSheetOnMobile", !0),
		modelValue: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		offset: w(Number, "offset", 8),
		openDelay: w(Number, "openDelay", 100),
		placement: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "APopover",
				propName: "placement",
				defaultValue: "bottom"
			}),
			validator: (e) => a.indexOf(e) !== -1
		},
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
			default: () => r({
				componentName: "APopover",
				propName: "trigger",
				defaultValue: "click"
			}),
			validator: (e) => ["click", "hover"].indexOf(e) !== -1
		},
		useEscape: w(Boolean, "useEscape", !0),
		zIndex: w([Number, String], "zIndex", void 0)
	},
	emits: [
		"close",
		"open",
		"update:modelValue"
	],
	setup(t, r) {
		let a = b(t, "id"), o = y(void 0), s = y(void 0), d = y(void 0), p = y(!1), C = f(() => `${a.value}_button`), w = () => o.value?.$el || o.value || document.getElementById(C.value), { isMobileWidth: T } = e(), E = f(() => !!(t.isBottomSheetOnMobile && T.value)), D = f(() => `${a.value}_popover`), O = f(() => `${a.value}_header`), { addPopperContainerInBody: ee, popperContainerIdSelector: k } = i(t), { placementCurrent: A, startFloating: j, stopFloating: M } = c(t, {
			arrowRef: d,
			getButtonElement: w,
			isSheet: E,
			onReferenceHidden: () => Y(),
			popoverRef: s
		}), { children: N, isFocusInside: P, onKeydownTab: F, onKeydownTrap: I, setFocusOnOpen: L, setFocusToButton: R } = l(t, {
			getButtonElement: w,
			popoverRef: s
		}), { close: z, initOpen: B, isOpen: V, onButtonClick: H, onFocusout: U, onMouseenter: W, onMouseleave: G, open: K, toggle: q } = u(t, r, {
			getButtonElement: w,
			isFocusInside: P,
			isSheet: E,
			popoverRef: s,
			setFocusOnOpen: L,
			setFocusToButton: R,
			startFloating: j,
			stopFloating: M
		}), J = () => z({ trigger: "close" });
		function Y() {
			let e = !!s.value?.contains(document.activeElement);
			z({ trigger: "referenceHidden" }), e && w()?.focus?.({ preventScroll: !0 });
		}
		let X = m("aPopover", void 0);
		v("aPopover", {
			addChild: (e) => N.add(e),
			removeChild: (e) => N.delete(e)
		}), X?.addChild(P), h(() => X?.removeChild(P)), x(E, () => {
			V.value && j();
		}, { flush: "post" });
		let Z = f(() => S(t.zIndex) ? void 0 : { "--a_popover_z_index": t.zIndex }), Q = (e) => e.tagName === "BUTTON" || e.tagName === "A" && e.hasAttribute("href"), te = (e) => {
			Q(e.currentTarget) || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), H());
		}, ne = f(() => ({
			id: C.value,
			"aria-controls": V.value ? D.value : void 0,
			"aria-expanded": V.value ? "true" : "false",
			"aria-haspopup": "dialog",
			onClick: H,
			onFocusout: U,
			onKeydown: te,
			onMouseenter: W,
			onMouseleave: G
		})), $ = () => {
			if (!r.slots.trigger) return;
			let e = document.getElementById(C.value);
			e && e.tagName !== "BUTTON" && !e.hasAttribute("data-a-popover-trigger") && (e.setAttribute("data-a-popover-trigger", ""), Q(e) ? n() && console.warn(`APopover "${a.value}": the trigger is a link, use a button (a link goes to another page).`) : (e.hasAttribute("role") || e.setAttribute("role", "button"), e.hasAttribute("tabindex") || e.setAttribute("tabindex", "0"), n() && console.warn(`APopover "${a.value}": the trigger <${e.tagName.toLowerCase()}> got role="button" and tabindex="0", use a <button>.`)));
		};
		return g(() => {
			p.value = !0, ee({ className: "a_popup_container" }), B(), $();
		}), _($), r.expose({
			close: z,
			open: K,
			toggle: q
		}), {
			arrowRef: d,
			buttonId: C,
			buttonRef: o,
			closeByButton: J,
			headerId: O,
			isMounted: p,
			isOpen: V,
			isSheet: E,
			onButtonClick: H,
			onFocusout: U,
			onMouseenter: W,
			onMouseleave: G,
			onPopoverKeydown: (e) => {
				e.key === "Tab" && E.value ? I(e) : e.key === "Tab" && F(e, { close: () => {
					t.closeOnFocusOut && z({ trigger: "focusout" });
				} });
			},
			placementCurrent: A,
			popoverId: D,
			popoverRef: s,
			popperContainerIdSelector: k,
			triggerAttributes: ne,
			zIndexStyle: Z
		};
	},
	render() {
		let e = { close: this.closeByButton }, n = !!(this.header || this.$slots.header), r = this.buttonText || this.buttonTitle || this.$attrs["aria-label"] || this.$slots.button, i = this.$slots.trigger ? this.$slots.trigger({
			attributes: this.triggerAttributes,
			close: this.closeByButton,
			isOpen: this.isOpen
		}) : p(o, {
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
			textScreenReader: this.buttonTextScreenReader ?? (r ? void 0 : "_A_POPOVER_BUTTON_"),
			title: this.buttonTitle,
			type: "button",
			...this.buttonAttributes,
			onClick: this.onButtonClick,
			onFocusout: this.onFocusout,
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave
		}, this.$slots.button ? { default: () => this.$slots.button() } : void 0);
		if (!this.isMounted || !this.isOpen) return [i, null];
		let a = p("div", {
			ref: "popoverRef",
			id: this.popoverId,
			role: "dialog",
			"aria-modal": this.isSheet ? "true" : void 0,
			"aria-labelledby": n ? this.headerId : this.buttonId,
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
			n || this.hasCloseButton ? p("div", { class: ["a_popover__header", { a_popover__header_empty: !n }] }, [n ? p(this.headerTag, {
				id: this.headerId,
				class: "a_popover__title"
			}, this.$slots.header ? this.$slots.header(e) : [p(t, {
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				html: this.header,
				tag: "span"
			})]) : "", this.hasCloseButton ? p(o, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn_close a_popover__close",
				iconLeft: s,
				textScreenReader: "_A_POPOVER_CLOSE_",
				title: "_A_POPOVER_CLOSE_",
				type: "button",
				onClick: this.closeByButton
			}) : ""]) : "",
			p("div", { class: "a_popover__body" }, this.$slots.default?.(e)),
			this.$slots.footer ? p("div", { class: "a_popover__footer" }, this.$slots.footer(e)) : ""
		]);
		return [i, p(d, {
			to: this.popperContainerIdSelector,
			disabled: !this.inBody && !this.isSheet
		}, [this.isSheet ? p("div", {
			"aria-hidden": "true",
			class: "a_popover__backdrop",
			style: this.zIndexStyle
		}) : null, a])];
	}
};
//#endregion
export { T as default };
