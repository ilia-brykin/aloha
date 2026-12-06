import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import n from "../AModal/compositionAPI/BodyHtmlAPI.js";
import r from "../AModal/AModal.js";
import i from "../ui/AForm/AForm.js";
import a from "./compositionAPI/DataFormAPI.js";
import o from "./compositionAPI/UpdateModalAPI.js";
import { h as s } from "vue";
import { uniqueId as c } from "lodash-es";
//#region src/AModalForm/AModalForm.js
var l = {
	name: "AModalForm",
	inheritAttrs: !1,
	props: {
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
		classColumns: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		classColumnDefault: {
			type: [String, Object],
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
		closeButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "closeButtonClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		closeButtonId: {
			type: String,
			required: !1,
			default: void 0
		},
		closeButtonText: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "closeButtonText",
				defaultValue: "_A_MODAL_BTN_CANCEL_"
			})
		},
		closeButtonTextScreenReaderFooter: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "closeButtonTextScreenReaderFooter"
			})
		},
		closeButtonTextScreenReaderHeader: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "closeButtonTextScreenReaderHeader",
				defaultValue: "_A_MODAL_BTN_TEXT_SCREEN_READER_CLOSE_HEADER_"
			})
		},
		dataForm: {
			type: Array,
			required: !1,
			default: () => []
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
		errors: {
			type: Object,
			required: !1,
			default: () => ({})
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
			default: () => t({
				componentName: "AModalForm",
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
			default: () => c("a_modal_form_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "idPrefix"
			})
		},
		isCloseButtonHide: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "isCloseButtonHide",
				defaultValue: !1
			})
		},
		isConfirm: {
			type: Boolean,
			required: !1
		},
		isDataFormHide: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "isDataFormHide",
				defaultValue: !1
			})
		},
		isDataFormRender: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "isDataFormRender",
				defaultValue: !0
			})
		},
		isFooterSticky: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "isFooterSticky",
				defaultValue: !1
			})
		},
		isModalHidden: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isRequired: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "isRequired",
				defaultValue: !1
			})
		},
		isSaveButtonHide: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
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
			default: () => t({
				componentName: "AModalForm",
				propName: "modalClass"
			})
		},
		modalStyle: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "modalStyle"
			})
		},
		modelValue: {
			type: Object,
			required: !1,
			default: void 0
		},
		save: {
			type: Function,
			required: !1,
			default: void 0
		},
		saveButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: () => t({
				componentName: "AModalForm",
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
			default: () => t({
				componentName: "AModalForm",
				propName: "saveButtonText",
				defaultValue: "_A_MODAL_BTN_SAVE_"
			})
		},
		saveButtonTextScreenReader: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "saveButtonTextScreenReader"
			})
		},
		selectorClose: {
			type: [String, Array],
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "selectorClose"
			})
		},
		selectorCloseIds: {
			type: [String, Array],
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "selectorCloseIds"
			})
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
			default: () => t({
				componentName: "AModalForm",
				propName: "size"
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => t({
				componentName: "AModalForm",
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
			default: () => t({
				componentName: "AModalForm",
				propName: "teleportSelector",
				defaultValue: "body"
			})
		},
		textErrorHeader: {
			type: String,
			required: !1,
			default: void 0
		},
		textRequired: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "textRequired"
			})
		},
		useEscape: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AModalForm",
				propName: "useEscape",
				defaultValue: !0
			})
		},
		useFlatErrors: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useFlatModel: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useFocusOnStart: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useHtmlIdAsKey: {
			type: Boolean,
			required: !1,
			default: !1
		},
		zIndex: {
			type: Number,
			required: !1,
			default: void 0
		}
	},
	emits: ["change", "update:modelValue"],
	setup(e, t) {
		let { bodyHtmlId: r } = n(e), { hasDataForm: i } = a(e), { changeLocal: s, updateModelLocal: c } = o(t);
		return {
			bodyHtmlId: r,
			changeLocal: s,
			hasDataForm: i,
			updateModelLocal: c
		};
	},
	render() {
		return s(r, {
			alwaysTranslate: this.alwaysTranslate,
			backdropZIndex: this.backdropZIndex,
			classExtra: this.classExtra,
			close: this.close,
			closeButtonClass: this.closeButtonClass,
			closeButtonId: this.closeButtonId,
			closeButtonText: this.closeButtonText,
			closeButtonTextScreenReaderFooter: this.closeButtonTextScreenReaderFooter,
			closeButtonTextScreenReaderHeader: this.closeButtonTextScreenReaderHeader,
			disabled: this.disabled,
			disabledSave: this.disabledSave,
			extra: this.extra,
			focusStartId: this.focusStartId,
			headerTag: this.headerTag,
			headerText: this.headerText,
			hideFooter: this.hideFooter,
			hideHeader: this.hideHeader,
			id: this.id,
			isCloseButtonHide: this.isCloseButtonHide,
			isConfirm: this.isConfirm,
			isFooterSticky: this.isFooterSticky,
			isModalHidden: this.isModalHidden,
			isSaveButtonHide: this.isSaveButtonHide,
			isLoadingContent: this.isLoadingContent,
			loading: this.loading,
			skeleton: this.skeleton,
			modalClass: this.modalClass,
			modalStyle: this.modalStyle,
			save: this.save,
			saveButtonClass: this.saveButtonClass,
			saveButtonId: this.saveButtonId,
			saveButtonText: this.saveButtonText,
			saveButtonTextScreenReader: this.saveButtonTextScreenReader,
			selectorClose: this.selectorClose,
			selectorCloseIds: this.selectorCloseIds,
			size: this.size,
			stop: this.stop,
			teleportSelector: this.teleportSelector,
			useEscape: this.useEscape,
			useFocusOnStart: this.useFocusOnStart,
			zIndex: this.zIndex,
			"aria-describedby": this.bodyHtmlId
		}, {
			...this.$slots || {},
			modalBody: () => [
				this.$slots.modalBodyPrepend && this.$slots.modalBodyPrepend(),
				this.bodyHtml && s(e, {
					id: this.bodyHtmlId,
					alwaysTranslate: this.alwaysTranslate,
					class: this.bodyHtmlClass,
					html: this.bodyHtml,
					extra: this.extra
				}),
				this.hasDataForm && s(i, {
					alwaysTranslate: this.alwaysTranslate,
					classColumns: this.classColumns,
					classColumnDefault: this.classColumnDefault,
					modelValue: this.modelValue,
					data: this.dataForm,
					errors: this.errors,
					idPrefix: this.idPrefix,
					isRequired: this.isRequired,
					textRequired: this.textRequired,
					textErrorHeader: this.textErrorHeader,
					isHide: this.isDataFormHide,
					isRender: this.isDataFormRender,
					useFlatErrors: this.useFlatErrors,
					useFlatModel: this.useFlatModel,
					useHtmlIdAsKey: this.useHtmlIdAsKey,
					"onUpdate:modelValue": this.updateModelLocal,
					onChange: this.changeLocal,
					onSubmit: () => {
						this.save && !this.disabled && !this.disabledSave && !this.loading && !this.isSaveButtonHide && this.save();
					}
				}, this.$slots),
				this.$slots.modalBodyAppend && this.$slots.modalBodyAppend()
			]
		});
	}
};
//#endregion
export { l as default };
