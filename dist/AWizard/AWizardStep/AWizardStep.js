import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import n from "./compositionAPI/ActiveAPI.js";
import r from "./compositionAPI/AttributesAPI.js";
import i from "./compositionAPI/DisabledAPI.js";
import a from "./compositionAPI/ErrorWarningAPI.js";
import o from "./compositionAPI/EventsAPI.js";
import s from "./compositionAPI/LinkClassAPI.js";
import c from "./compositionAPI/NumberAPI.js";
import l from "./compositionAPI/StatusTextAPI.js";
import { getTranslatedText as u } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { ExclamationCircleFill as d, XCircleFill as f } from "../utils/icons.js";
import { h as p } from "vue";
// src/AWizard/AWizardStep/AWizardStep.js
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
		let { isStepActive: u, isStepBeforeActive: d, isStepVisited: f } = n(e), { stepNumber: p, stepNumberText: m } = c(e, { isStepActive: u }), { isStepDisabled: h } = i(e), { linkClass: g } = s(e, {
			isStepActive: u,
			isStepBeforeActive: d,
			isStepDisabled: h,
			isStepVisited: f
		}), { onClick: _ } = o(e, t, { isStepDisabled: h }), { stepStatusTextId: v, stepTextId: y } = r(e), { iconErrorWarning: b, titleIconErrorWarning: x } = a(e), { statusText: S } = l(e, {
			isStepActive: u,
			isStepVisited: f,
			titleIconErrorWarning: x
		});
		return {
			iconErrorWarning: b,
			isStepActive: u,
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
		let n = this.step.slotLabel && this.$slots[this.step.slotLabel] ? this.$slots[this.step.slotLabel]({
			isStepActive: this.isStepActive,
			isStepDisabled: this.isStepDisabled,
			step: this.step,
			stepIndex: this.stepIndex,
			stepNumber: this.stepNumber,
			stepTextId: this.stepTextId
		}) : [this.isStepNumberVisible && p("span", { class: "a_wizard__step__number" }, [this.step.icon ? p(e, {
			class: "a_wizard__step__number__icon",
			icon: this.step.icon
		}) : p(t, {
			class: "a_wizard__step__number__text",
			tag: "span",
			text: this.stepNumberText,
			extra: {
				stepActive: this.stepNumber,
				stepsCount: this.stepsCount
			}
		})]), p("span", { class: "a_wizard__step__text" }, [p(t, {
			id: this.stepTextId,
			class: "a_wizard__step__text__child",
			extra: this.extra,
			html: this.step.label,
			tag: "span"
		}), this.iconErrorWarning && p(e, {
			class: "a_wizard__step__text__icon",
			icon: this.iconErrorWarning,
			"aria-hidden": "true",
			title: u({ placeholder: this.titleIconErrorWarning })
		})])];
		return p("li", { class: ["a_wizard__step", { a_wizard__step_active: this.isStepActive }] }, [
			this.isStepActive ? p("span", {
				class: this.linkClass,
				title: this.step.title,
				"aria-current": "step"
			}, n) : p("button", {
				type: "button",
				class: this.linkClass,
				disabled: this.isStepDisabled,
				title: this.step.title,
				"aria-describedby": this.stepStatusTextId,
				onClick: this.onClick
			}, n),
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
export { m as default };
