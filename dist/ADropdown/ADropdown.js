import e from "../AIcon/AIcon.js";
import t from "../ATooltip/compositionAPI/PopperContainerAPI.js";
import n from "../directives/AOnHooks.js";
import r from "../const/placements.js";
import i from "../AElement/AElement.js";
import { focusableSelector as a } from "../const/AFocusableElements.js";
import o from "../compositionAPI/APopupAPI.js";
import s from "./compositionAPI/ActionsAPI.js";
import c from "./compositionAPI/AttributesAPI.js";
import l from "./compositionAPI/ClassAPI.js";
import u from "./compositionAPI/EventsAPI.js";
import d from "./compositionAPI/FocusAPI.js";
import f from "./compositionAPI/PopoverAPI.js";
import p from "./compositionAPI/RefsAPI.js";
import m from "./compositionAPI/ToggleAPI.js";
import h from "./ADropdownGroup.js";
import { Teleport as g, computed as _, h as v, onBeforeUnmount as y, onMounted as b, ref as x, toRef as S, withDirectives as C } from "vue";
import { difference as w, uniqueId as T } from "lodash-es";
var E = {
	name: "ADropdown",
	inheritAttrs: !1,
	props: {
		actions: {
			type: Array,
			required: !1,
			default: () => []
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		buttonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		buttonClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		buttonIconAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		buttonIconClass: {
			type: String,
			required: !1,
			default: void 0
		},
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
		buttonIconTag: {
			type: String,
			required: !1,
			default: void 0
		},
		buttonIsTitleHtml: {
			type: Boolean,
			required: !1
		},
		buttonLoading: {
			type: Boolean,
			required: !1,
			default: !1
		},
		buttonLoadingAlign: {
			type: String,
			required: !1,
			default: "right",
			validator: (e) => ["right", "left"].indexOf(e) !== -1
		},
		buttonLoadingClass: {
			type: [String, Object],
			required: !1,
			default: "a_spinner_small"
		},
		buttonPrevent: {
			type: Boolean,
			required: !1
		},
		buttonStop: {
			type: Boolean,
			required: !1
		},
		buttonTag: {
			type: String,
			required: !1,
			default: "button"
		},
		buttonText: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		buttonTextAriaHidden: {
			type: Boolean,
			required: !1,
			default: !1
		},
		buttonTextClass: {
			type: String,
			required: !1,
			default: void 0
		},
		buttonTextScreenReader: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		buttonTitle: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		buttonTitlePlacement: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => [
				"top",
				"left",
				"bottom",
				"right"
			].indexOf(e) !== -1
		},
		caretIcon: {
			type: String,
			required: !1,
			default: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>"
		},
		class: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		dropdownAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		dropdownClass: {
			type: String,
			required: !1,
			default: void 0
		},
		dropdownRenderDefault: {
			type: Boolean,
			required: !1
		},
		dropdownTag: {
			type: String,
			required: !1,
			default: "ul"
		},
		elementsForArrows: {
			type: String,
			required: !1,
			default: a
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		keyGroup: {
			type: [
				String,
				Number,
				Array
			],
			required: !1,
			default: void 0
		},
		keyGroupLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		floatingFlip: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		floatingShift: {
			type: Object,
			required: !1,
			default: () => ({
				use: !0,
				crossAxis: !0,
				padding: 20
			})
		},
		hasCaret: {
			type: Boolean,
			required: !1,
			default: !0
		},
		id: {
			type: String,
			required: !1,
			default: () => T("a_dropdown_")
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isCloseByClickInside: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isCloseByClickOutside: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isHideWithoutActionAndSlot: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isListWidthSameWithButton: {
			type: Boolean,
			required: !1
		},
		lockArrowsNavigation: {
			type: Boolean,
			required: !1,
			default: !0
		},
		lockTabNavigation: {
			type: Boolean,
			required: !1,
			default: !0
		},
		menuWidth: {
			type: Number,
			required: !1,
			default: void 0
		},
		persist: {
			type: Boolean,
			required: !1,
			default: !0
		},
		placement: {
			type: String,
			required: !1,
			default: "bottom-start",
			validator: (e) => r.indexOf(e) !== -1
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: "a_tooltip_container"
		},
		readonly: {
			type: Boolean,
			required: !1,
			default: !1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		triggers: {
			type: Array,
			required: !1,
			default: () => ["click"],
			validator: (e) => w(e, [
				"click",
				"hover",
				"focus"
			]).length === 0
		},
		useEscape: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useRem: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["open", "close"],
	setup(e, n) {
		let r = S(e, "elementsForArrows"), i = S(e, "id"), a = x(!1), { closePopup: h, openPopup: g } = o(), { dropdownButtonRef: v, dropdownRef: C } = p(), { actionsFiltered: w, hasActions: T, hasTemplateActions: E } = s(e), D = _(() => T.value && !n.slots.dropdown && !E.value), O = _(() => D.value ? "[role=\"menuitem\"]:not([disabled]):not([aria-disabled=\"true\"])" : r.value), { getElementsForArrows: k, setFocusToFirstElement: A, setFocusToLastElement: j } = d(e, {
			arrowsSelector: O,
			dropdownRef: C
		}), { destroyPopover: M, startPopper: N } = f(e, {
			dropdownButtonRef: v,
			dropdownRef: C,
			onReferenceHidden: ie
		}), { buttonWidth: P, destroyEventCloseClick: F, destroyEventPressArrows: I, initWasOpened: ee, onClose: L, onKeydown: R, onOpen: z, onToggle: B, statusExpanded: V, timerCloseHover: H, triggerOpen: U, wasOpened: W } = m(e, n, {
			closePopup: h,
			destroyPopover: M,
			dropdownButtonRef: v,
			dropdownRef: C,
			getElementsForArrows: k,
			openPopup: g,
			setFocusToFirstElement: A,
			setFocusToLastElement: j,
			startPopper: N
		}), { eventsLocal: G, eventsMenu: K } = u(e, {
			onToggle: B,
			onKeydown: R,
			onOpen: z,
			onClose: L,
			timerCloseHover: H,
			triggerOpen: U
		}), { idLocal: q, buttonAttributesDisabled: J, buttonAttributesLocal: Y, buttonTagLocal: X, dropdownAttributesLocal: Z, isMenuRendered: Q, menuId: $ } = c(e, {
			eventsMenu: K,
			isMenu: D,
			statusExpanded: V,
			wasOpened: W
		}), { addPopperContainerInBody: te, popperContainerIdSelector: ne } = t(e), { buttonClassLocal: re } = l(e);
		function ie() {
			L({
				isFocusButton: !1,
				trigger: "referenceHidden"
			});
		}
		return ee(), b(() => {
			a.value = !0, te();
		}), y(() => {
			F(), I(), M(), h({ id: i.value });
		}), {
			actionsFiltered: w,
			buttonAttributesDisabled: J,
			buttonAttributesLocal: Y,
			buttonClassLocal: re,
			buttonTagLocal: X,
			buttonWidth: P,
			dropdownAttributesLocal: Z,
			dropdownButtonRef: v,
			dropdownRef: C,
			eventsLocal: G,
			hasActions: T,
			idLocal: q,
			isMenu: D,
			isMenuRendered: Q,
			isMounted: a,
			menuId: $,
			onClose: L,
			onOpen: z,
			popperContainerIdSelector: ne,
			startPopper: N,
			statusExpanded: V
		};
	},
	render() {
		return !this.isMounted || this.isHideWithoutActionAndSlot && !this.hasActions && !this.$slots.dropdown ? null : [v(i, {
			ref: "dropdownButtonRef",
			...this.$attrs,
			id: this.idLocal,
			alwaysTranslate: this.alwaysTranslate,
			tag: this.buttonTagLocal,
			class: this.buttonClassLocal,
			text: this.buttonText,
			textScreenReader: this.buttonTextScreenReader ?? (this.buttonText || this.buttonTitle || this.$attrs.ariaLabel || this.$attrs["aria-label"] ? void 0 : "_A_DROPDOWN_BUTTON_SCREEN_READER_"),
			textAriaHidden: this.buttonTextAriaHidden,
			textClass: this.buttonTextClass,
			title: this.buttonTitle,
			isTitleHtml: this.buttonIsTitleHtml,
			titlePlacement: this.buttonTitlePlacement,
			loading: this.buttonLoading,
			loadingClass: this.buttonLoadingClass,
			loadingAlign: this.buttonLoadingAlign,
			iconLeft: this.buttonIconLeft,
			iconRight: this.buttonIconRight,
			iconClass: this.buttonIconClass,
			iconAttributes: this.buttonIconAttributes,
			iconTag: this.buttonIconTag,
			prevent: this.buttonPrevent,
			stop: this.buttonStop,
			extra: this.extra,
			type: "button",
			attributes: this.buttonAttributesLocal,
			...this.buttonAttributesDisabled,
			...this.eventsLocal
		}, {
			default: () => this.$slots.button && this.$slots.button(),
			buttonAppend: () => this.hasCaret && !this.readonly && v(e, {
				class: "a_dropdown__caret",
				icon: this.caretIcon
			})
		}), v(g, {
			to: this.popperContainerIdSelector,
			disabled: !this.inBody
		}, [this.isMenuRendered && C(v("div", {
			ref: "dropdownRef",
			"aria-hidden": this.statusExpanded ? void 0 : "true",
			...this.dropdownAttributesLocal
		}, [v(this.dropdownTag, {
			id: this.menuId,
			role: this.isMenu ? "menu" : void 0,
			"aria-labelledby": this.isMenu ? this.idLocal : void 0
		}, [this.$slots.dropdown && this.$slots.dropdown(), this.hasActions && v(h, {
			actions: this.actionsFiltered,
			alwaysTranslate: this.alwaysTranslate,
			dropdownId: this.idLocal,
			isMenu: this.isMenu
		}, this.$slots)])]), [[n, { mounted: this.startPopper }]])])];
	}
};
//#endregion
export { E as default };
