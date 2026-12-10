import e from "../AElement/AElement.js";
import t from "../ALoading/ALoading.js";
import n from "../ATranslation/ATranslation.js";
import r from "./compositionAPI/AttributesAPI.js";
import i from "./compositionAPI/BackdropAPI.js";
import a from "./compositionAPI/BodyHtmlAPI.js";
import o from "./compositionAPI/CloseFromOutsideAPI.js";
import s from "./compositionAPI/DisabledAPI.js";
import c from "./compositionAPI/EscapeAPI.js";
import l from "./compositionAPI/FocusAPI.js";
import u from "../compositionAPI/FocusByDestroyAPI.js";
import d from "./compositionAPI/KeydownAPI.js";
import f from "./compositionAPI/ShowModalAPI.js";
import p from "./compositionAPI/SizeAPI.js";
import m from "./compositionAPI/WrapperAPI.js";
import h from "./compositionAPI/ZIndexAPI.js";
import { getTranslatedAttributes as g } from "../ATranslation/compositionAPI/UtilsAPI.js";
import _ from "../AIcon/Icons/Close.js";
import { getPropDefault as v } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as y, renderSkeleton as b } from "../ASkeleton/utils/renderSkeleton.js";
import { Teleport as x, h as S, mergeProps as C, onBeforeUnmount as w, onMounted as T, onUnmounted as E, toRef as D, watch as O } from "vue";
import { uniqueId as k } from "lodash-es";
// src/AModal/AModal.js
var A = {
	name: "AModal",
	inheritAttrs: !1,
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		backdropZIndex: {
			type: Number,
			required: !1,
			default: void 0
		},
		bodyHtml: {
			type: String,
			required: !1,
			default: ""
		},
		bodyHtmlClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: void 0
		},
		classExtra: {
			type: [String, Object],
			required: !1,
			default: "a_modal_class_extra"
		},
		close: {
			type: Function,
			required: !0
		},
		closeButtonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		closeButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "closeButtonClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		closeButtonId: {
			type: String,
			required: !1,
			default: void 0
		},
		closeOnBackdrop: {
			type: Boolean,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "closeOnBackdrop",
				defaultValue: !1
			})
		},
		closeButtonText: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "closeButtonText",
				defaultValue: "_A_MODAL_BTN_CANCEL_"
			})
		},
		closeButtonTextScreenReaderFooter: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "closeButtonTextScreenReaderFooter"
			})
		},
		closeButtonTextScreenReaderHeader: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "closeButtonTextScreenReaderHeader",
				defaultValue: "_A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_HEADER_"
			})
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disabledSave: {
			type: Boolean,
			required: !1,
			default: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		focusStartId: {
			type: String,
			required: !1,
			default: void 0
		},
		headerTag: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "headerTag",
				defaultValue: "h2"
			})
		},
		headerText: {
			type: String,
			required: !1,
			default: void 0
		},
		hideFooter: {
			type: Boolean,
			required: !1
		},
		hideHeader: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !1,
			default: () => k("a_modal_")
		},
		isCloseButtonHide: {
			type: Boolean,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "isCloseButtonHide",
				defaultValue: !1
			})
		},
		isConfirm: {
			type: Boolean,
			required: !1
		},
		isFooterSticky: {
			type: Boolean,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "isFooterSticky",
				defaultValue: !1
			})
		},
		isModalHidden: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isSaveButtonHide: {
			type: Boolean,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "isSaveButtonHide",
				defaultValue: !1
			})
		},
		isLoadingContent: {
			type: Boolean,
			required: !1
		},
		loading: {
			type: Boolean,
			required: !1
		},
		modalClass: {
			type: [String, Object],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "modalClass"
			})
		},
		modalStyle: {
			type: [String, Object],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "modalStyle"
			})
		},
		save: {
			type: Function,
			required: !1,
			default: void 0
		},
		saveButtonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		saveButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "saveButtonClass",
				defaultValue: "a_btn a_btn_primary"
			})
		},
		saveButtonId: {
			type: String,
			required: !1,
			default: void 0
		},
		saveButtonText: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "saveButtonText",
				defaultValue: "_A_MODAL_BTN_SAVE_"
			})
		},
		saveButtonTextScreenReader: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "saveButtonTextScreenReader"
			})
		},
		selectorClose: {
			type: [String, Array],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "selectorClose"
			})
		},
		selectorCloseIds: {
			type: [String, Array],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "selectorCloseIds"
			})
		},
		showCloseButtonHeader: {
			type: Boolean,
			required: !1,
			default: !0
		},
		size: {
			type: String,
			validator: (e) => [
				"small",
				"large",
				"xl",
				"xxl",
				"fullscreen"
			].indexOf(e) !== -1,
			default: () => v({
				componentName: "AModal",
				propName: "size"
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		stop: {
			type: Boolean,
			required: !1
		},
		teleportSelector: {
			type: String,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "teleportSelector",
				defaultValue: "body"
			})
		},
		useEscape: {
			type: Boolean,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "useEscape",
				defaultValue: !0
			})
		},
		useFocusOnStart: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useInert: {
			type: Boolean,
			required: !1,
			default: () => v({
				componentName: "AModal",
				propName: "useInert",
				defaultValue: !0
			})
		},
		zIndex: {
			type: Number,
			required: !1,
			default: void 0
		}
	},
	setup(e) {
		let t = D(e, "isModalHidden"), n = Symbol("AModal"), { stylesBackdrop: g, stylesZIndexModal: _ } = h(e, { modalKey: n }), { bodyHtmlId: v } = a(e), { destroyEventBusCloseFromOutside: y, initEventBusCloseFromOutside: b } = o(e), { headerId: x } = r(e), { sizeClass: S } = p(e), { disabledLocal: C } = s(e), { modalRef: k, modalWrapperRef: A, setFocusByShowModal: j, trapFocus: M } = l(e), { setFocusByDestroy: N } = u(e), { pressEscape: P } = c(e), { setListenerForKeydown: F, removeListenerForKeydown: I } = d({
			modalKey: n,
			pressEscape: P,
			trapFocus: M
		}), { hideModal: L, showModal: R } = f(e, {
			modalKey: n,
			modalWrapperRef: A,
			removeListenerForKeydown: I,
			setFocusByDestroy: N,
			setFocusByShowModal: j,
			setListenerForKeydown: F
		}), { onClickModal: z, onMousedownModal: B } = i(e, {
			disabledLocal: C,
			modalRef: k
		}), { clickWrapperStoppPropagationEventMap: V } = m(e);
		return O(t, () => {
			t.value ? L() : R();
		}), b(), T(() => {
			R();
		}), w(() => {
			y();
		}), E(() => {
			L();
		}), {
			bodyHtmlId: v,
			clickWrapperStoppPropagationEventMap: V,
			disabledLocal: C,
			headerId: x,
			modalRef: k,
			modalWrapperRef: A,
			onClickModal: z,
			onMousedownModal: B,
			sizeClass: S,
			stylesBackdrop: g,
			stylesZIndexModal: _
		};
	},
	render() {
		let r = this.hideFooter ? "" : S("div", {
			ref: "modal_footer",
			class: ["a_modal_footer", { a_modal_footer_sticky: this.isFooterSticky }]
		}, [S(t, {
			alwaysTranslate: this.alwaysTranslate,
			isLoading: this.loading
		}, () => [S("div", { class: "a_modal_footer_actions" }, [
			this.$slots.modalFooterPrepend && this.$slots.modalFooterPrepend(),
			!this.isSaveButtonHide && this.save && S(e, {
				id: this.saveButtonId,
				alwaysTranslate: this.alwaysTranslate,
				class: this.saveButtonClass,
				disabled: this.disabledLocal || this.disabledSave,
				extra: this.extra,
				html: this.saveButtonText,
				textAriaHidden: !!this.saveButtonTextScreenReader,
				textScreenReader: this.saveButtonTextScreenReader,
				type: "button",
				...this.saveButtonAttributes,
				onClick: this.save
			}),
			!this.isCloseButtonHide && S(e, {
				id: this.closeButtonId,
				alwaysTranslate: this.alwaysTranslate,
				class: this.closeButtonClass,
				disabled: this.disabledLocal,
				extra: this.extra,
				html: this.closeButtonText,
				textAriaHidden: !!this.closeButtonTextScreenReaderFooter,
				textScreenReader: this.closeButtonTextScreenReaderFooter,
				type: "button",
				...this.closeButtonAttributes,
				onClick: () => this.close(!0)
			}),
			this.$slots.modalFooterAppend && this.$slots.modalFooterAppend()
		])])]);
		return S(x, { to: this.teleportSelector }, [S("div", {
			ref: "modalWrapperRef",
			...this.clickWrapperStoppPropagationEventMap
		}, [S("div", C({
			ref: "modalRef",
			id: this.id,
			class: [
				"a_modal",
				this.modalClass,
				this.classExtra,
				{
					a_modal_confirm: this.isConfirm,
					a_modal_show: !this.isModalHidden
				}
			],
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": this.headerId,
			"aria-describedby": this.bodyHtmlId,
			...g({
				attr: "aria-label",
				placeholder: this.ariaLabel,
				extra: this.extra
			}),
			style: [this.modalStyle, this.stylesZIndexModal],
			onMousedown: this.onMousedownModal,
			onClick: this.onClickModal
		}, this.$attrs), [S("div", { class: ["a_modal_dialog a_modal_dialog_scrollable", this.sizeClass] }, [S("div", { class: ["a_modal_content", { a_modal_content_with_footer_sticky: this.isFooterSticky }] }, [
			this.hideHeader ? "" : S("div", {
				ref: "modal_header",
				class: "a_modal_header"
			}, [S("div", { id: this.headerId }, [this.$slots.modalHeader ? this.$slots.modalHeader() : "", this.headerText ? S(this.headerTag, { class: "a_modal_title" }, [S(n, {
				alwaysTranslate: this.alwaysTranslate,
				tag: "span",
				html: this.headerText,
				extra: this.extra
			})]) : ""]), this.showCloseButtonHeader ? S(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn_close",
				disabled: this.disabledLocal,
				iconLeft: _,
				textScreenReader: this.closeButtonTextScreenReaderHeader,
				title: this.closeButtonTextScreenReaderHeader,
				type: "button",
				onClick: () => this.close(!0)
			}) : ""]),
			S("div", {
				ref: "modal_body",
				class: "a_modal_body"
			}, [S("div", {
				ref: "modal_body_content",
				class: "a_modal_body__content"
			}, this.isLoadingContent && y(this.skeleton) ? [b(this.skeleton, {
				title: !1,
				rows: 4
			})] : [this.bodyHtml && S(n, {
				id: this.bodyHtmlId,
				alwaysTranslate: this.alwaysTranslate,
				class: this.bodyHtmlClass,
				html: this.bodyHtml,
				extra: this.extra
			}), this.$slots.modalBody && this.$slots.modalBody()]), this.isFooterSticky ? r : ""]),
			this.isFooterSticky ? "" : r
		])])])]), !this.isModalHidden && S("div", {
			class: ["a_backdrop a_backdrop_fade a_backdrop_show", { a_backdrop_confirm: this.isConfirm }],
			style: this.stylesBackdrop
		})]);
	}
};
export { A as default };
