import e from "../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../../ATranslation/ATranslation.js";
import r from "./compositionAPI/ActiveAPI.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/DisabledAPI.js";
import o from "./compositionAPI/ErrorWarningAPI.js";
import s from "./compositionAPI/EventsAPI.js";
import c from "./compositionAPI/LinkClassAPI.js";
import l from "./compositionAPI/NumberAPI.js";
import u from "./compositionAPI/StatusTextAPI.js";
import { ExclamationCircleFill as d, XCircleFill as f } from "../utils/icons.js";
import { h as p } from "vue";
//#region src/AWizard/AWizardStep/AWizardStep.js
var m = {
	name: "AWizardStep",
	props: {
		extra: {
			type: Object,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		isBackButtonDisabled: {
			type: Boolean,
			required: !0
		},
		isBackStepButtonDisabled: {
			type: Boolean,
			required: !0
		},
		isForwardButtonDisabled: {
			type: Boolean,
			required: !0
		},
		isForwardStepButtonDisabled: {
			type: Boolean,
			required: !0
		},
		isMobile: {
			type: Boolean,
			required: !0
		},
		isStepNumberVisible: {
			type: Boolean,
			required: !0
		},
		showOnlyActiveStepMobile: {
			type: Boolean,
			required: !1,
			default: !0
		},
		step: {
			type: Object,
			required: !0
		},
		stepActiveComputed: {
			type: Number,
			required: !1,
			default: 0
		},
		stepIconError: {
			type: String,
			required: !1,
			default: f
		},
		stepIconErrorText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_ERROR_"
		},
		stepIconWarning: {
			type: String,
			required: !1,
			default: d
		},
		stepIconWarningText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_WARNING_"
		},
		stepIndex: {
			type: Number,
			required: !0
		},
		stepsCount: {
			type: Number,
			required: !0
		},
		stepsVisitedComputed: {
			type: Object,
			required: !1,
			default: void 0
		}
	},
	emits: ["onStepClick"],
	setup(e, t) {
		let { isStepActive: n, isStepBeforeActive: d, isStepVisited: f } = r(e), { stepNumber: p, stepNumberText: m } = l(e, { isStepActive: n }), { isStepDisabled: h } = a(e), { linkClass: g } = c(e, {
			isStepActive: n,
			isStepBeforeActive: d,
			isStepDisabled: h,
			isStepVisited: f
		}), { onClick: _ } = s(e, t, { isStepDisabled: h }), { stepStatusTextId: v, stepTextId: y } = i(e), { iconErrorWarning: b, titleIconErrorWarning: x } = o(e), { statusText: S } = u(e, {
			isStepActive: n,
			isStepVisited: f,
			titleIconErrorWarning: x
		});
		return {
			iconErrorWarning: b,
			isStepActive: n,
			isStepDisabled: h,
			linkClass: g,
			onClick: _,
			statusText: S,
			stepNumber: p,
			stepNumberText: m,
			stepStatusTextId: v,
			stepTextId: y,
			titleIconErrorWarning: x
		};
	},
	render() {
		let r = this.step.slotLabel && this.$slots[this.step.slotLabel] ? this.$slots[this.step.slotLabel]({
			isStepActive: this.isStepActive,
			isStepDisabled: this.isStepDisabled,
			step: this.step,
			stepIndex: this.stepIndex,
			stepNumber: this.stepNumber,
			stepTextId: this.stepTextId
		}) : [this.isStepNumberVisible && p("span", { class: "a_wizard__step__number" }, [this.step.icon ? p(e, {
			class: "a_wizard__step__number__icon",
			icon: this.step.icon
		}) : p(n, {
			class: "a_wizard__step__number__text",
			tag: "span",
			text: this.stepNumberText,
			extra: {
				stepActive: this.stepNumber,
				stepsCount: this.stepsCount
			}
		})]), p("span", { class: "a_wizard__step__text" }, [p(n, {
			id: this.stepTextId,
			class: "a_wizard__step__text__child",
			extra: this.extra,
			html: this.step.label,
			tag: "span"
		}), this.iconErrorWarning && p(e, {
			class: "a_wizard__step__text__icon",
			icon: this.iconErrorWarning,
			"aria-hidden": "true",
			title: t({ placeholder: this.titleIconErrorWarning })
		})])];
		return p("li", { class: ["a_wizard__step", { a_wizard__step_active: this.isStepActive }] }, [
			this.isStepActive ? p("span", {
				class: this.linkClass,
				title: this.step.title,
				"aria-current": "step"
			}, r) : p("button", {
				type: "button",
				class: this.linkClass,
				disabled: this.isStepDisabled,
				title: this.step.title,
				"aria-describedby": this.stepStatusTextId,
				onClick: this.onClick
			}, r),
			p("span", {
				id: this.stepStatusTextId,
				class: "a_sr_only"
			}, this.statusText),
			p("span", {
				class: "a_wizard__step__divider",
				"aria-hidden": "true"
			})
		]);
	}
};
//#endregion
export { m as default };
