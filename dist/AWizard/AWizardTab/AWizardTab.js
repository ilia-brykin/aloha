import e from "./compositionAPI/ActiveAPI.js";
import t from "./compositionAPI/ContentIdAPI.js";
import n from "./compositionAPI/HeadingAPI.js";
import r from "./compositionAPI/VisibilityAPI.js";
import { h as i } from "vue";
//#region src/AWizard/AWizardTab/AWizardTab.js
var a = {
	name: "AWizardTab",
	props: {
		extra: {
			type: Object,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		isStepHeadingVisible: {
			type: Boolean,
			required: !1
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
		stepHeadingTag: {
			type: String,
			required: !1,
			default: "h3"
		},
		stepIconErrorText: {
			type: String,
			required: !1,
			default: "_A_WIZARD_STEP_ERROR_"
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
			default: () => ({})
		}
	},
	setup(i) {
		let { isStepActive: a } = e(i), { isStepRender: o, styleStep: s } = r(i, { isStepActive: a }), { contentId: c } = t(i), { headingId: l, headingText: u } = n(i);
		return {
			contentId: c,
			headingId: l,
			headingText: u,
			isStepRender: o,
			styleStep: s
		};
	},
	render() {
		return this.isStepRender ? i("div", {
			id: this.contentId,
			class: "a_wizard__tab_pane",
			style: this.styleStep,
			role: "group",
			"aria-labelledby": this.headingId
		}, [i(this.stepHeadingTag, {
			id: this.headingId,
			class: ["a_wizard__step_heading", { a_sr_only: !this.isStepHeadingVisible }],
			tabindex: -1
		}, this.headingText), this.$slots[this.step.slot] && this.$slots[this.step.slot]({
			step: this.step,
			stepIndex: this.stepIndex
		})]) : null;
	}
};
//#endregion
export { a as default };
