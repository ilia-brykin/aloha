import e from "../../AElement/AElement.js";
import t from "./compositionAPI/DisabledAPI.js";
import n from "./compositionAPI/EventsAPI.js";
import r from "./compositionAPI/FirstLastAPI.js";
import i from "./compositionAPI/HideAPI.js";
import { h as a } from "vue";
//#region src/AWizard/AWizardToolbar/AWizardToolbar.js
var o = {
	name: "AWizardToolbar",
	props: {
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
			required: !1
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
			default: void 0
		},
		backButtonTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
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
			default: void 0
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
			required: !1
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
			default: void 0
		},
		forwardButtonTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		isBackButtonDisabled: {
			type: Boolean,
			required: !0
		},
		isBackButtonHide: {
			type: Boolean,
			required: !1
		},
		isBackFirstButtonHide: {
			type: Boolean,
			required: !1
		},
		isButtonsLoading: {
			type: Boolean,
			required: !1
		},
		isForwardButtonDisabled: {
			type: Boolean,
			required: !0
		},
		isForwardButtonHide: {
			type: Boolean,
			required: !1
		},
		isForwardLastButtonHide: {
			type: Boolean,
			required: !1
		},
		stepActiveComputed: {
			type: Number,
			required: !1,
			default: 0
		},
		steps: {
			type: Array,
			required: !0
		}
	},
	emits: [
		"finish",
		"goOneStepBack",
		"goOneStepForward"
	],
	setup(e, a) {
		let { isStepActiveFirst: o, isStepActiveLast: s } = r(e), { isBackButtonDisabledLocal: c, isForwardButtonDisabledLocal: l } = t(e, {
			isStepActiveFirst: o,
			isStepActiveLast: s
		}), { isBackButtonHideLocal: u, isForwardButtonHideLocal: d } = i(e, {
			isStepActiveFirst: o,
			isStepActiveLast: s
		}), { goOneStepBack: f, goOneStepForward: p } = n(e, a);
		return {
			goOneStepBack: f,
			goOneStepForward: p,
			isStepActiveLast: s,
			isBackButtonDisabledLocal: c,
			isBackButtonHideLocal: u,
			isForwardButtonDisabledLocal: l,
			isForwardButtonHideLocal: d
		};
	},
	render() {
		return a("div", { class: "a_wizard__toolbar" }, [
			!this.isBackButtonHideLocal && a(e, {
				class: this.backButtonClass,
				disabled: this.isBackButtonDisabledLocal,
				extra: this.extra,
				iconLeft: this.backButtonIconLeft,
				iconRight: this.backButtonIconRight,
				loading: this.isButtonsLoading,
				text: this.backButtonText,
				textAriaHidden: !0,
				textScreenReader: this.backButtonTitle,
				title: this.backButtonTitle,
				type: "button",
				onClick: this.goOneStepBack,
				...this.backButtonAttributes
			}),
			this.finishButtonText && this.isStepActiveLast ? a(e, {
				class: this.finishButtonClass,
				disabled: this.isForwardButtonDisabled,
				extra: this.extra,
				loading: this.isButtonsLoading,
				text: this.finishButtonText,
				type: "button",
				onClick: () => this.$emit("finish"),
				...this.finishButtonAttributes
			}) : !this.isForwardButtonHideLocal && a(e, {
				class: this.forwardButtonClass,
				disabled: this.isForwardButtonDisabledLocal,
				extra: this.extra,
				iconLeft: this.forwardButtonIconLeft,
				iconRight: this.forwardButtonIconRight,
				loading: this.isButtonsLoading,
				text: this.forwardButtonText,
				textAriaHidden: !0,
				textScreenReader: this.forwardButtonTitle,
				title: this.forwardButtonTitle,
				type: "button",
				onClick: this.goOneStepForward,
				...this.forwardButtonAttributes
			}),
			this.$slots.toolbar && this.$slots.toolbar()
		]);
	}
};
//#endregion
export { o as default };
