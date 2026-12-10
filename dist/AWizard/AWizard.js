import e from "../ATranslation/ATranslation.js";
import t from "./AWizardStep/AWizardStep.js";
import n from "./AWizardTab/AWizardTab.js";
import r from "./AWizardToolbar/AWizardToolbar.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/ChangeStepAPI.js";
import o from "./compositionAPI/ClassAPI.js";
import s from "./compositionAPI/EventsAPI.js";
import c from "./compositionAPI/FocusAPI.js";
import l from "./compositionAPI/LocalAPI.js";
import u from "./compositionAPI/MobileAPI.js";
import d from "./compositionAPI/StepsAPI.js";
import f from "./compositionAPI/TeleportAPI.js";
import p from "./compositionAPI/TypeAPI.js";
import { ExclamationCircleFill as m, XCircleFill as h } from "./utils/icons.js";
import { getPropDefault as g } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as _, renderSkeleton as v } from "../ASkeleton/utils/renderSkeleton.js";
import { Teleport as y, h as b } from "vue";
import { isNil as x, uniqueId as S } from "lodash-es";
// src/AWizard/AWizard.js
var C = {
	name: "AWizard",
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: "_A_WIZARD_ARIA_LABEL_"
		},
		ariaLabelSteps: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEPS_ARIA_LABEL_"
		},
		classExtra: {
			type: [String, Object],
			required: !1,
			default: "a_wizard_class_extra"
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
		backButtonTitle: {
			type: String,
			required: !1,
			default: "_A_WIZARD_PREVIOUS_TITLE_"
		},
		beforeStepChange: {
			type: Function,
			required: !1,
			default: void 0
		},
		extra: {
			type: Object,
			required: !1,
			default: () => ({})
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
			default: () => S("a_wizard_")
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
		isStepHeadingVisible: {
			type: Boolean,
			required: !1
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
		isToolbarBottom: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isToolbarTop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		showOnlyActiveStepMobile: {
			type: Boolean,
			required: !1,
			default: !0
		},
		loading: {
			type: Boolean,
			required: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => g({
				componentName: "AWizard",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		stepActive: {
			type: Number,
			required: !1,
			default: void 0
		},
		stepHeadingTag: {
			type: String,
			required: !1,
			default: "h3"
		},
		stepIconError: {
			type: String,
			required: !1,
			default: h
		},
		stepIconErrorText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_ERROR_"
		},
		stepIconWarning: {
			type: String,
			required: !1,
			default: m
		},
		stepIconWarningText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_WARNING_"
		},
		steps: {
			type: Array,
			required: !1,
			default: () => []
		},
		stepsProgressbarText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEPS_PROGRESSBAR_TEXT_{{stepActive}}_{{stepsCount}}_"
		},
		stepsVisited: {
			type: Object,
			required: !1,
			default: void 0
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
					if (t.type in n) return x(e) || n[t.type].indexOf(e) !== -1;
				} else return [
					"square",
					"circle",
					"square-bordered",
					"circle-bordered"
				].indexOf(e) !== -1;
				return !1;
			}
		},
		toolbarBottomTeleportId: {
			type: String,
			required: !1,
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
		let { subTypeLocal: n } = p(e), { classWizard: r } = o(e, { subTypeLocal: n }), { setFocusToActiveStep: m, setFocusToInvalid: h } = c(e), { changeStep: g } = a(e, t), { initStepActive: _, stepActiveComputed: v, stepActiveLocal: y, stepsVisitedComputed: b, stepsVisitedLocal: x } = l(e, {
			changeStep: g,
			setFocusToActiveStep: m
		}), { ariaLabelAttributes: S, ariaLabelStepsAttributes: C, idProgressbar: w } = i(e), { finish: T, goOneStepBack: E, goOneStepForward: D, isStepChangeChecking: O, onStepClick: k } = s(e, t, {
			setFocusToInvalid: h,
			stepActiveComputed: v,
			stepActiveLocal: y,
			stepsVisitedLocal: x
		}), { stepActiveNumber: A, stepsCount: j } = d(e, { stepActiveComputed: v }), { toolbarBottomTeleportSelector: M, useTeleportToolbarBottom: N } = f(e), { isMobileLocal: P } = u(e);
		return _(), {
			ariaLabelAttributes: S,
			ariaLabelStepsAttributes: C,
			classWizard: r,
			finish: T,
			goOneStepBack: E,
			goOneStepForward: D,
			idProgressbar: w,
			isMobileLocal: P,
			isStepChangeChecking: O,
			onStepClick: k,
			stepActiveComputed: v,
			stepActiveNumber: A,
			stepsCount: j,
			stepsVisitedComputed: b,
			toolbarBottomTeleportSelector: M,
			useTeleportToolbarBottom: N
		};
	},
	render() {
		let i = b(r, {
			backButtonAttributes: this.backButtonAttributes,
			backButtonClass: this.backButtonClass,
			backButtonIconLeft: this.backButtonIconLeft,
			backButtonIconRight: this.backButtonIconRight,
			backButtonText: this.backButtonText,
			backButtonTitle: this.backButtonTitle,
			extra: this.extra,
			finishButtonAttributes: this.finishButtonAttributes,
			finishButtonClass: this.finishButtonClass,
			finishButtonText: this.finishButtonText,
			forwardButtonAttributes: this.forwardButtonAttributes,
			forwardButtonClass: this.forwardButtonClass,
			forwardButtonIconLeft: this.forwardButtonIconLeft,
			forwardButtonIconRight: this.forwardButtonIconRight,
			forwardButtonText: this.forwardButtonText,
			forwardButtonTitle: this.forwardButtonTitle,
			isBackButtonDisabled: this.isBackButtonDisabled,
			isBackButtonHide: this.isBackButtonHide,
			isBackFirstButtonHide: this.isBackFirstButtonHide,
			isButtonsLoading: this.isButtonsLoading || this.isStepChangeChecking,
			isForwardButtonDisabled: this.isForwardButtonDisabled,
			isForwardButtonHide: this.isForwardButtonHide,
			isForwardLastButtonHide: this.isForwardLastButtonHide,
			stepActiveComputed: this.stepActiveComputed,
			steps: this.steps,
			onFinish: this.finish,
			onGoOneStepBack: this.goOneStepBack,
			onGoOneStepForward: this.goOneStepForward
		}, this.$slots);
		return b("div", {
			id: this.id,
			"aria-describedby": this.ariaLabelAttributes.role ? this.idProgressbar : void 0,
			class: [
				this.classWizard,
				this.classExtra,
				{
					a_wizard_mobile: this.isMobileLocal,
					a_wizard_show_only_active_step_mobile: this.showOnlyActiveStepMobile
				}
			],
			...this.ariaLabelAttributes
		}, [
			b(e, {
				id: this.idProgressbar,
				class: "a_sr_only",
				extra: {
					stepActive: this.stepActiveNumber,
					stepsCount: this.stepsCount
				},
				tag: "span",
				text: this.stepsProgressbarText
			}),
			b("ul", {
				class: "a_wizard__steps",
				...this.ariaLabelStepsAttributes
			}, [this.steps.map((e, n) => b(t, {
				key: this.keyId ? e[this.keyId] : n,
				id: this.id,
				extra: this.extra,
				isBackButtonDisabled: this.isBackButtonDisabled,
				isBackStepButtonDisabled: this.isBackStepButtonDisabled,
				isForwardButtonDisabled: this.isForwardButtonDisabled,
				isForwardStepButtonDisabled: this.isForwardStepButtonDisabled,
				isMobile: this.isMobileLocal,
				isStepNumberVisible: this.isStepNumberVisible,
				showOnlyActiveStepMobile: this.showOnlyActiveStepMobile,
				step: e,
				stepActiveComputed: this.stepActiveComputed,
				stepIconError: this.stepIconError,
				stepIconErrorText: this.stepIconErrorText,
				stepIconWarning: this.stepIconWarning,
				stepIconWarningText: this.stepIconWarningText,
				stepIndex: n,
				stepsCount: this.stepsCount,
				stepsVisitedComputed: this.stepsVisitedComputed,
				onOnStepClick: this.onStepClick
			}, this.$slots))]),
			this.isToolbarTop && i,
			b("div", { class: "a_wizard__tab_content" }, this.loading && _(this.skeleton) ? [v(this.skeleton, {
				title: !1,
				rows: 4
			})] : [this.steps.map((e, t) => b(n, {
				key: this.keyId ? e[this.keyId] : t,
				id: this.id,
				extra: this.extra,
				isStepHeadingVisible: this.isStepHeadingVisible,
				step: e,
				stepActiveComputed: this.stepActiveComputed,
				stepHeadingTag: this.stepHeadingTag,
				stepIconErrorText: this.stepIconErrorText,
				stepIconWarningText: this.stepIconWarningText,
				stepIndex: t,
				stepsCount: this.stepsCount,
				stepsVisitedComputed: this.stepsVisitedComputed
			}, this.$slots))]),
			this.isToolbarBottom && b(y, {
				to: this.toolbarBottomTeleportSelector,
				disabled: !this.useTeleportToolbarBottom
			}, [i])
		]);
	}
};
export { C as default };
