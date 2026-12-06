import { getPropDefault as e } from "../plugins/AComponentsPlugin.js";
import t from "../AModal/AModal.js";
import { ExclamationCircleFill as n, XCircleFill as r } from "../AWizard/utils/icons.js";
import i from "../AWizard/AWizard.js";
import a from "./compositionAPI/EmitsAPI.js";
import o from "./compositionAPI/IdsAPI.js";
import s from "./compositionAPI/ScrollAPI.js";
import c from "./compositionAPI/VisibleAPI.js";
import { computed as l, h as u, ref as d, watch as f } from "vue";
import { isNil as p, uniqueId as m } from "lodash-es";
//#region src/AModalWizard/AModalWizard.js
var h = {
	name: "AModalWizard",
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
		classExtra: {
			type: [String, Object],
			required: !1,
			default: "a_modal_class_extra"
		},
		classWizardExtra: {
			type: [String, Object],
			required: !1,
			default: "a_wizard_class_extra"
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
			default: () => e({
				componentName: "AModalWizard",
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
			default: () => e({
				componentName: "AModalWizard",
				propName: "closeButtonText",
				defaultValue: "_A_MODAL_BTN_CANCEL_"
			})
		},
		closeButtonTextScreenReaderFooter: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "closeButtonTextScreenReaderFooter"
			})
		},
		closeButtonTextScreenReaderHeader: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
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
			default: () => e({
				componentName: "AModalWizard",
				propName: "headerTag",
				defaultValue: "h2"
			})
		},
		headerText: {
			type: String,
			required: !1,
			default: void 0
		},
		hideHeader: {
			type: Boolean,
			required: !1
		},
		isCloseButtonHide: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "isCloseButtonHide",
				defaultValue: !1
			})
		},
		isFooterSticky: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "isFooterSticky",
				defaultValue: !1
			})
		},
		isSaveButtonLastStepOnly: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "isSaveButtonLastStepOnly",
				defaultValue: !1
			})
		},
		isSaveButtonHide: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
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
			default: () => e({
				componentName: "AModalWizard",
				propName: "modalClass"
			})
		},
		modalStyle: {
			type: [String, Object],
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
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
			default: () => e({
				componentName: "AModalWizard",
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
			default: () => e({
				componentName: "AModalWizard",
				propName: "saveButtonText",
				defaultValue: "_A_MODAL_BTN_SAVE_"
			})
		},
		saveButtonTextScreenReader: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "saveButtonTextScreenReader"
			})
		},
		selectorClose: {
			type: [String, Array],
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "selectorClose"
			})
		},
		selectorCloseIds: {
			type: [String, Array],
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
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
			default: () => e({
				componentName: "AModalWizard",
				propName: "size"
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		stop: {
			type: Boolean,
			required: !1
		},
		useEscape: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "AModalWizard",
				propName: "useEscape",
				defaultValue: !0
			})
		},
		useFocusOnStart: {
			type: Boolean,
			required: !1,
			default: !0
		},
		zIndex: {
			type: Number,
			required: !1,
			default: void 0
		},
		ariaLabel: {
			type: String,
			required: !1,
			default: ""
		},
		ariaLabelSteps: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEPS_ARIA_LABEL_"
		},
		backButtonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		backButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		backButtonIconLeft: {
			type: String,
			required: !1,
			default: void 0
		},
		backButtonIconRight: {
			type: String,
			required: !1,
			default: void 0
		},
		backButtonText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_PREVIOUS_"
		},
		beforeStepChange: {
			type: Function,
			required: !1,
			default: void 0
		},
		backButtonTitle: {
			type: String,
			required: !1,
			default: "_A_WIZARD_PREVIOUS_TITLE_"
		},
		forwardButtonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		forwardButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		forwardButtonIconLeft: {
			type: String,
			required: !1,
			default: void 0
		},
		forwardButtonIconRight: {
			type: String,
			required: !1,
			default: void 0
		},
		forwardButtonText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_NEXT_"
		},
		finishButtonAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		finishButtonClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: "a_btn a_btn_primary"
		},
		finishButtonText: {
			type: String,
			required: !1,
			default: void 0
		},
		forwardButtonTitle: {
			type: String,
			required: !1,
			default: "_A_WIZARD_NEXT_TITLE_"
		},
		hasFocusJump: {
			type: Boolean,
			required: !1,
			default: !0
		},
		id: {
			type: String,
			required: !1,
			default: () => m("a_modal_wizard_")
		},
		isBackButtonDisabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isBackButtonHide: {
			type: Boolean,
			required: !1
		},
		isBackFirstButtonHide: {
			type: Boolean,
			required: !1
		},
		isBackStepButtonDisabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isButtonsLoading: {
			type: Boolean,
			required: !1
		},
		isControlOutside: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isForwardButtonDisabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isForwardButtonHide: {
			type: Boolean,
			required: !1
		},
		isForwardLastButtonHide: {
			type: Boolean,
			required: !1
		},
		isForwardStepButtonDisabled: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isMobile: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isStepNumberVisible: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isStepsJustified: {
			type: Boolean,
			required: !1,
			default: !0
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		scrollToTopOnStepChange: {
			type: Boolean,
			default: !0
		},
		showOnlyActiveStepMobile: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isStepHeadingVisible: {
			type: Boolean,
			required: !1
		},
		stepHeadingTag: {
			type: String,
			required: !1,
			default: "h3"
		},
		stepActive: {
			type: Number,
			default: void 0
		},
		stepIconError: {
			type: String,
			required: !1,
			default: r
		},
		stepIconErrorText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_ERROR_"
		},
		stepIconWarning: {
			type: String,
			required: !1,
			default: n
		},
		stepIconWarningText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_WARNING_"
		},
		steps: {
			type: Array,
			default: () => []
		},
		stepsProgressbarText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEPS_PROGRESSBAR_TEXT_{{stepActive}}_{{stepsCount}}_"
		},
		subType: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e, t) => {
				let n = {
					arrows: [],
					basic: [],
					line: [
						"square",
						"circle",
						"square-bordered",
						"circle-bordered"
					],
					round: []
				};
				if (t) {
					if (t.type in n) return p(e) || n[t.type].indexOf(e) !== -1;
				} else return [
					"square",
					"circle",
					"square-bordered",
					"circle-bordered"
				].indexOf(e) !== -1;
				return !1;
			}
		},
		stepsVisited: {
			type: Object,
			default: void 0
		},
		type: {
			type: String,
			required: !1,
			default: "basic",
			validator: (e) => [
				"arrows",
				"line",
				"round",
				"basic"
			].indexOf(e) !== -1
		}
	},
	emits: [
		"changeStep",
		"finish",
		"goStepBack",
		"goStepForward"
	],
	setup(e, t) {
		let { footerId: n, wizardId: r } = o(e), { initWizard: i, isWizardVisible: u } = c(), { modalBodyRef: m, scrollToTop: h } = s(e), { changeStepLocal: g, goStepBackLocal: _, goStepForwardLocal: v } = a(t, { scrollToTop: h });
		i();
		let y = d(0);
		return f(() => e.stepActive, (e) => {
			p(e) || (y.value = e);
		}, { immediate: !0 }), {
			changeStep: (e) => {
				y.value = e.stepIndex, g(e);
			},
			isSaveButtonHideLocal: l(() => e.isSaveButtonHide ? !0 : e.isSaveButtonLastStepOnly && y.value < e.steps.length - 1),
			footerId: n,
			changeStepLocal: g,
			goStepBackLocal: _,
			goStepForwardLocal: v,
			isWizardVisible: u,
			modalBodyRef: m,
			wizardId: r
		};
	},
	render() {
		return u(t, {
			ref: "modalBodyRef",
			alwaysTranslate: this.alwaysTranslate,
			backdropZIndex: this.backdropZIndex,
			classExtra: this.classExtra,
			close: this.close,
			closeButtonAttributes: this.closeButtonAttributes,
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
			hideHeader: this.hideHeader,
			id: this.id,
			isCloseButtonHide: this.isCloseButtonHide,
			isFooterSticky: this.isFooterSticky,
			isSaveButtonHide: this.isSaveButtonHideLocal,
			isLoadingContent: this.isLoadingContent,
			loading: this.loading,
			skeleton: this.skeleton,
			modalClass: this.modalClass,
			modalStyle: this.modalStyle,
			save: this.save,
			saveButtonAttributes: this.saveButtonAttributes,
			saveButtonClass: this.saveButtonClass,
			saveButtonId: this.saveButtonId,
			saveButtonText: this.saveButtonText,
			saveButtonTextScreenReader: this.saveButtonTextScreenReader,
			selectorClose: this.selectorClose,
			selectorCloseIds: this.selectorCloseIds,
			showCloseButtonHeader: this.showCloseButtonHeader,
			size: this.size,
			stop: this.stop,
			useEscape: this.useEscape,
			useFocusOnStart: this.useFocusOnStart,
			zIndex: this.zIndex
		}, {
			...this.$slots || {},
			modalBody: () => [this.isWizardVisible && u(i, {
				id: this.wizardId,
				"aria-label": this.ariaLabel,
				"aria-label-steps": this.ariaLabelSteps,
				beforeStepChange: this.beforeStepChange,
				finishButtonAttributes: this.finishButtonAttributes,
				finishButtonClass: this.finishButtonClass,
				finishButtonText: this.finishButtonText,
				isStepHeadingVisible: this.isStepHeadingVisible,
				stepHeadingTag: this.stepHeadingTag,
				backButtonAttributes: this.backButtonAttributes,
				backButtonClass: this.backButtonClass,
				backButtonIconLeft: this.backButtonIconLeft,
				backButtonIconRight: this.backButtonIconRight,
				backButtonText: this.backButtonText,
				backButtonTitle: this.backButtonTitle,
				classExtra: this.classWizardExtra,
				forwardButtonAttributes: this.forwardButtonAttributes,
				forwardButtonClass: this.forwardButtonClass,
				forwardButtonIconLeft: this.forwardButtonIconLeft,
				forwardButtonIconRight: this.forwardButtonIconRight,
				forwardButtonText: this.forwardButtonText,
				forwardButtonTitle: this.forwardButtonTitle,
				hasFocusJump: this.hasFocusJump,
				extra: this.extra,
				isBackButtonDisabled: this.isBackButtonDisabled,
				isBackButtonHide: this.isBackButtonHide,
				isBackFirstButtonHide: this.isBackFirstButtonHide,
				isBackStepButtonDisabled: this.isBackStepButtonDisabled,
				isButtonsLoading: this.isButtonsLoading,
				isControlOutside: this.isControlOutside,
				isForwardButtonDisabled: this.isForwardButtonDisabled,
				isForwardButtonHide: this.isForwardButtonHide,
				isForwardLastButtonHide: this.isForwardLastButtonHide,
				isForwardStepButtonDisabled: this.isForwardStepButtonDisabled,
				isMobile: this.isMobile,
				isStepNumberVisible: this.isStepNumberVisible,
				isStepsJustified: this.isStepsJustified,
				keyId: this.keyId,
				isToolbarBottom: !0,
				isToolbarTop: !1,
				showOnlyActiveStepMobile: this.showOnlyActiveStepMobile,
				stepActive: this.stepActive,
				stepIconError: this.stepIconError,
				stepIconErrorText: this.stepIconErrorText,
				stepIconWarning: this.stepIconWarning,
				stepIconWarningText: this.stepIconWarningText,
				steps: this.steps,
				stepsProgressbarText: this.stepsProgressbarText,
				stepsVisited: this.stepsVisited,
				subType: this.subType,
				toolbarBottomTeleportId: this.footerId,
				type: this.type,
				onChangeStep: this.changeStep,
				onFinish: (e) => this.$emit("finish", e),
				onGoStepBack: this.goStepBackLocal,
				onGoStepForward: this.goStepForwardLocal
			}, this.$slots)],
			modalFooterPrepend: () => [
				this.$slots.modalWizardFooterPrepend && this.$slots.modalWizardFooterPrepend(),
				u("div", { id: this.footerId }),
				this.$slots.modalWizardFooterAppend && this.$slots.modalWizardFooterAppend()
			]
		});
	}
};
//#endregion
export { h as default };
