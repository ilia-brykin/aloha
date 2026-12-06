import e, { getTranslationContent as t } from "../ATranslation/compositionAPI/MissingTranslationAPI.js";
import n from "../ATranslation/ATranslation.js";
import r from "../AButton/AButton.js";
import i from "./compositionAPI/BtnAttributesAPI.js";
import a from "./compositionAPI/ExpandedAPI.js";
import o from "./compositionAPI/HeightAPI.js";
import s from "./compositionAPI/IsOpenAPI.js";
import c from "./compositionAPI/ObservingAPI.js";
import l from "./compositionAPI/ScreenReaderAPI.js";
import u from "./compositionAPI/TextLengthAPI.js";
import d from "./compositionAPI/TextOrHtmlAPI.js";
import f from "./compositionAPI/ToggleAPI.js";
import { h as p, onBeforeUnmount as m, watch as h } from "vue";
import { uniqueId as g } from "lodash-es";
//#region src/AShowMore/AShowMore.js
var _ = {
	name: "AShowMore",
	inheritAttrs: !0,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		btnAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		btnClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_link a_p_0"
		},
		btnIconLeftLess: {
			type: String,
			required: !1,
			default: void 0
		},
		btnIconLeftMore: {
			type: String,
			required: !1,
			default: void 0
		},
		btnIconRightLess: {
			type: String,
			required: !1,
			default: void 0
		},
		btnIconRightMore: {
			type: String,
			required: !1,
			default: void 0
		},
		btnId: {
			type: String,
			required: !1,
			default: void 0
		},
		btnParentClass: {
			type: String,
			required: !1,
			default: "a_text_center"
		},
		btnTextLess: {
			type: String,
			required: !1,
			default: "_A_SHOW_MORE_LESS_"
		},
		btnTextMore: {
			type: String,
			required: !1,
			default: "_A_SHOW_MORE_MORE_"
		},
		btnTitleLess: {
			type: String,
			required: !1,
			default: void 0
		},
		btnTitleMore: {
			type: String,
			required: !1,
			default: void 0
		},
		btnTitlePlacement: {
			type: String,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		height: {
			type: Number,
			required: !1,
			default: 200,
			validator: (e) => e >= 0
		},
		hideWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		html: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => g("a_show_more_")
		},
		isBtnTitleHtml: {
			type: Boolean,
			required: !1
		},
		isOpenDefault: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modelValue: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		safeHtml: {
			type: String,
			required: !1,
			default: void 0
		},
		showLess: {
			type: Boolean,
			required: !1,
			default: !0
		},
		text: {
			type: String,
			required: !1,
			default: void 0
		},
		textLength: {
			type: Number,
			required: !1,
			default: void 0,
			validator: (e) => e > 0
		}
	},
	emits: ["toggle", "update:modelValue"],
	setup(n, r) {
		let { expose: p } = r, { initIsOpen: g, isOpen: _ } = s(n);
		g();
		let { hasTextAndLength: v, isBtnHiddenDependentOnTextLength: y, isTextShorterThanTextLength: b, textLocal: x } = u(n, { isOpen: _ }), { isTextOrHtmlVisible: S } = d(n, { textLocal: x }), { checkHeight: C, containerRef: w, isMoreButtonObservingVisible: T, startObservingMutation: E, stopObservingMutation: D } = c(n, { isBtnHiddenDependentOnTextLength: y }), { btnIconLeft: O, btnIconRight: k, btnText: A, btnTitle: j, buttonRef: M, isButtonVisible: N } = i(n, {
			hasTextAndLength: v,
			isMoreButtonObservingVisible: T,
			isOpen: _,
			isTextShorterThanTextLength: b
		}), { onFocusinContent: P, toggleButton: F } = f(n, r, {
			containerRef: w,
			hasTextAndLength: v,
			isButtonVisible: N,
			isOpen: _,
			stopObservingMutation: D
		}), { maxHeightStyle: I } = o(n, {
			hasTextAndLength: v,
			isOpen: _
		}), { textScreenReaderLocal: L } = l({
			hasTextAndLength: v,
			isOpen: _
		}), { ariaExpanded: R } = a({
			hasTextAndLength: v,
			isOpen: _
		});
		p({
			buttonRef: M,
			containerRef: w,
			isOpen: _,
			toggleButton: F
		}), h(w, () => {
			D(), C(), E();
		}, { flush: "post" }), m(() => {
			D();
		});
		let { hasMissingTranslation: z } = e(n, { values: () => [t(n)] });
		return {
			hasMissingTranslation: z,
			ariaExpanded: R,
			btnIconLeft: O,
			btnIconRight: k,
			btnText: A,
			btnTitle: j,
			buttonRef: M,
			containerRef: w,
			hasTextAndLength: v,
			isButtonVisible: N,
			isOpen: _,
			isTextOrHtmlVisible: S,
			maxHeightStyle: I,
			onFocusinContent: P,
			textLocal: x,
			textScreenReaderLocal: L,
			toggleButton: F
		};
	},
	render() {
		return this.hasMissingTranslation ? null : p("div", { class: ["a_show_more", { a_show_more_open: this.isOpen }] }, [p("div", {
			class: "a_show_more__wrapper",
			style: this.maxHeightStyle,
			onFocusin: this.onFocusinContent
		}, [p("div", {
			ref: "containerRef",
			id: this.id
		}, [this.isTextOrHtmlVisible && p(n, {
			alwaysTranslate: this.alwaysTranslate,
			tag: "div",
			text: this.textLocal,
			html: this.html,
			safeHtml: this.safeHtml
		}), this.$slots.default && this.$slots.default({
			isButtonVisible: this.isButtonVisible,
			isOpen: this.isOpen
		})])]), this.isButtonVisible && p("div", { class: this.btnParentClass }, [p(r, {
			ref: "buttonRef",
			id: this.btnId,
			alwaysTranslate: this.alwaysTranslate,
			"aria-controls": this.id,
			"aria-expanded": this.ariaExpanded,
			class: ["a_show_more__button", this.btnClass],
			disabled: this.disabled,
			iconLeft: this.btnIconLeft,
			iconRight: this.btnIconRight,
			isTitleHtml: this.isBtnTitleHtml,
			text: this.btnText,
			textAriaHidden: !this.hasTextAndLength,
			textScreenReader: this.textScreenReaderLocal,
			title: this.btnTitle,
			titlePlacement: this.btnTitlePlacement,
			...this.btnAttributes,
			onClick: this.toggleButton
		}, () => this.$slots.button && this.$slots.button({
			isButtonVisible: this.isButtonVisible,
			isOpen: this.isOpen
		}))])]);
	}
};
//#endregion
export { _ as default };
