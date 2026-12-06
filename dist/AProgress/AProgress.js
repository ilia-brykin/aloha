import { getTranslatedAttributes as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import t from "./compositionAPI/ClassBarAPI.js";
import n from "./compositionAPI/DurationAPI.js";
import r from "./compositionAPI/ValuePercentAPI.js";
import i from "./compositionAPI/WidthAPI.js";
import { h as a } from "vue";
//#region src/AProgress/AProgress.js
var o = {
	name: "AProgress",
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: "_A_PROGRESS_ARIA_LABEL_"
		},
		classProgressBar: {
			type: [
				String,
				Object,
				Function
			],
			required: !1,
			default: void 0
		},
		duration: {
			type: Number,
			required: !1,
			default: void 0
		},
		indeterminate: {
			type: Boolean,
			required: !1,
			default: !1
		},
		max: {
			type: Number,
			required: !1,
			default: 100
		},
		min: {
			type: Number,
			required: !1,
			default: 0
		},
		reverse: {
			type: Boolean,
			required: !1,
			default: !1
		},
		showValue: {
			type: Boolean,
			required: !1,
			default: !0
		},
		striped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		stripedFlow: {
			type: Boolean,
			required: !1,
			default: !1
		},
		value: {
			type: Number,
			required: !1,
			default: 0
		},
		valueTextInteger: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	setup(e) {
		let { widthPercent: a } = i(e), { valuePercent: o } = r(e, { widthPercent: a }), { classProgressBarLocal: s } = t(e, { widthPercent: a }), { durationLocal: c } = n(e);
		return {
			classProgressBarLocal: s,
			durationLocal: c,
			valuePercent: o,
			widthPercent: a
		};
	},
	render() {
		let t;
		return this.$slots.progressText ? t = a("span", { class: "a_progress__text" }, [this.$slots.progressText && this.$slots.progressText({ valuePercent: this.valuePercent })]) : this.showValue && (t = a("span", { class: "a_progress__text" }, this.valuePercent)), a("div", { class: ["a_progress", { a_progress_reverse: this.reverse }] }, [a("div", {
			class: [
				"a_progress__bar",
				{
					a_progress__bar_striped: this.striped,
					a_progress__bar_striped_flow: this.stripedFlow,
					a_progress__bar_indeterminate: this.indeterminate
				},
				this.classProgressBarLocal
			],
			role: "progressbar",
			...this.ariaLabel ? e({
				attr: "aria-label",
				placeholder: this.ariaLabel
			}) : {},
			"aria-valuenow": this.value,
			"aria-valuemin": this.min,
			"aria-valuemax": this.max,
			style: {
				width: `${this.widthPercent}%`,
				"animation-duration": this.durationLocal
			}
		}, [t])]);
	}
};
//#endregion
export { o as default };
