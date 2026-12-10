import e from "../AElement/AElement.js";
import t from "../ATranslation/ATranslation.js";
import n from "./compositionAPI/BtnAttributesAPI.js";
import r from "./compositionAPI/IsOpenAPI.js";
import i, { getTranslationContent as a } from "../ATranslation/compositionAPI/MissingTranslationAPI.js";
import o from "./compositionAPI/TextOrHtmlAPI.js";
import s from "./compositionAPI/ToggleAPI.js";
import { h as c } from "vue";
import { uniqueId as l } from "lodash-es";
// src/ADisclosure/ADisclosure.js
var u = {
	name: "ADisclosure",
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
			default: "_A_DISCLOSURE_LESS_"
		},
		btnTextMore: {
			type: String,
			required: !1,
			default: "_A_DISCLOSURE_MORE_"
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
		hideWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		htmlLess: {
			type: String,
			required: !1,
			default: void 0
		},
		htmlMore: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => l("a_disclosure_")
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
		safeHtmlLess: {
			type: String,
			required: !1,
			default: void 0
		},
		safeHtmlMore: {
			type: String,
			required: !1,
			default: void 0
		},
		showLess: {
			type: Boolean,
			required: !1,
			default: !0
		},
		showMore: {
			type: Boolean,
			required: !1,
			default: !0
		},
		textLess: {
			type: String,
			required: !1,
			default: void 0
		},
		textMore: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: ["toggle", "update:modelValue"],
	setup(e, t) {
		let { expose: c } = t, { initIsOpen: l, isOpen: u } = r(e), { htmlLocal: d, isTextOrHtmlVisible: f, safeHtmlLocal: p, textLocal: m } = o(e, { isOpen: u }), { btnIconLeft: h, btnIconRight: g, btnText: _, btnTitle: v, buttonRef: y, isButtonVisible: b } = n(e, { isOpen: u }), { containerRef: x, toggleButton: S } = s(e, t, {
			isButtonVisible: b,
			isOpen: u
		});
		l(), c({
			buttonRef: y,
			containerRef: x,
			isOpen: u,
			toggleButton: S
		});
		let { hasMissingTranslation: C } = i(e, { values: () => [a({
			text: e.textLess,
			safeHtml: e.safeHtmlLess,
			html: e.htmlLess
		}), a({
			text: e.textMore,
			safeHtml: e.safeHtmlMore,
			html: e.htmlMore
		})] });
		return {
			hasMissingTranslation: C,
			btnIconLeft: h,
			btnIconRight: g,
			btnText: _,
			btnTitle: v,
			buttonRef: y,
			containerRef: x,
			htmlLocal: d,
			isButtonVisible: b,
			isOpen: u,
			isTextOrHtmlVisible: f,
			safeHtmlLocal: p,
			textLocal: m,
			toggleButton: S
		};
	},
	render() {
		return this.hasMissingTranslation ? null : c("div", { class: ["a_show_more", { a_show_more_open: this.isOpen }] }, [c("div", { class: "a_show_more__wrapper" }, [c("div", {
			ref: "containerRef",
			id: this.id
		}, [this.isTextOrHtmlVisible && c(t, {
			alwaysTranslate: this.alwaysTranslate,
			html: this.htmlLocal,
			safeHtml: this.safeHtmlLocal,
			tag: "div",
			text: this.textLocal
		}), this.isOpen ? this.$slots.more && this.$slots.more({
			isButtonVisible: this.isButtonVisible,
			isOpen: this.isOpen
		}) : this.$slots.less && this.$slots.less({
			isButtonVisible: this.isButtonVisible,
			isOpen: this.isOpen
		})])]), this.isButtonVisible && c("div", { class: this.btnParentClass }, [c(e, {
			ref: "buttonRef",
			id: this.btnId,
			alwaysTranslate: this.alwaysTranslate,
			"aria-controls": this.id,
			"aria-expanded": this.isOpen ? "true" : "false",
			class: ["a_show_more__button", this.btnClass],
			disabled: this.disabled,
			iconLeft: this.btnIconLeft,
			iconRight: this.btnIconRight,
			isTitleHtml: this.isBtnTitleHtml,
			text: this.btnText,
			title: this.btnTitle,
			titlePlacement: this.btnTitlePlacement,
			type: "button",
			...this.btnAttributes,
			onClick: this.toggleButton
		}, () => this.$slots.button && this.$slots.button({
			isButtonVisible: this.isButtonVisible,
			isOpen: this.isOpen
		}))])]);
	}
};
export { u as default };
