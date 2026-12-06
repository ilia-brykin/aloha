import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as n, renderSkeleton as r } from "../ASkeleton/utils/renderSkeleton.js";
import { ExclamationCircleFill as i, XCircleFill as a } from "./utils/icons.js";
import o from "./AWizardStep/AWizardStep.js";
import s from "./AWizardTab/AWizardTab.js";
import c from "./AWizardToolbar/AWizardToolbar.js";
import l from "./compositionAPI/AttributesAPI.js";
import u from "./compositionAPI/ChangeStepAPI.js";
import d from "./compositionAPI/ClassAPI.js";
import f from "./compositionAPI/EventsAPI.js";
import p from "./compositionAPI/FocusAPI.js";
import m from "./compositionAPI/LocalAPI.js";
import h from "./compositionAPI/MobileAPI.js";
import g from "./compositionAPI/StepsAPI.js";
import _ from "./compositionAPI/TeleportAPI.js";
import v from "./compositionAPI/TypeAPI.js";
import { Teleport as y, h as b } from "vue";
import { isNil as x, uniqueId as S } from "lodash-es";
//#region src/AWizard/AWizard.js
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
			default: () => t({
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
			default: a
		},
		stepIconErrorText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_ERROR_"
		},
		stepIconWarning: {
			type: String,
			required: !1,
			default: i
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
		let { subTypeLocal: n } = v(e), { classWizard: r } = d(e, { subTypeLocal: n }), { setFocusToActiveStep: i, setFocusToInvalid: a } = p(e), { changeStep: o } = u(e, t), { initStepActive: s, stepActiveComputed: c, stepActiveLocal: y, stepsVisitedComputed: b, stepsVisitedLocal: x } = m(e, {
			changeStep: o,
			setFocusToActiveStep: i
		}), { ariaLabelAttributes: S, ariaLabelStepsAttributes: C, idProgressbar: w } = l(e), { finish: T, goOneStepBack: E, goOneStepForward: D, isStepChangeChecking: O, onStepClick: k } = f(e, t, {
			setFocusToInvalid: a,
			stepActiveComputed: c,
			stepActiveLocal: y,
			stepsVisitedLocal: x
		}), { stepActiveNumber: A, stepsCount: j } = g(e, { stepActiveComputed: c }), { toolbarBottomTeleportSelector: M, useTeleportToolbarBottom: N } = _(e), { isMobileLocal: P } = h(e);
		return s(), {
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
			stepActiveComputed: c,
			stepActiveNumber: A,
			stepsCount: j,
			stepsVisitedComputed: b,
			toolbarBottomTeleportSelector: M,
			useTeleportToolbarBottom: N
		};
	},
	render() {
		let t = b(c, {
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
			}, [this.steps.map((e, t) => b(o, {
				key: this.keyId ? e[this.keyId] : t,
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
				stepIndex: t,
				stepsCount: this.stepsCount,
				stepsVisitedComputed: this.stepsVisitedComputed,
				onOnStepClick: this.onStepClick
			}, this.$slots))]),
			this.isToolbarTop && t,
			b("div", { class: "a_wizard__tab_content" }, this.loading && n(this.skeleton) ? [r(this.skeleton, {
				title: !1,
				rows: 4
			})] : [this.steps.map((e, t) => b(s, {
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
			}, [t])
		]);
	}
};
//#endregion
export { C as default };
