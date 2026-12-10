import e from "./compositionAPI/CircleAPI.js";
import t from "./compositionAPI/CircleSizesAPI.js";
import n from "./compositionAPI/SvgAPI.js";
import r from "../AProgress/compositionAPI/ValuePercentAPI.js";
import i from "../AProgress/compositionAPI/WidthAPI.js";
import { getTranslatedAttributes as a } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { h as o } from "vue";
// src/AProgressCircle/AProgressCircle.js
var s = {
	name: "AProgressCircle",
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: "_A_PROGRESS_ARIA_LABEL_"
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
		rotate: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => e >= 0 && e <= 360
		},
		showValue: {
			type: Boolean,
			required: !1,
			default: !0
		},
		strokeWidth: {
			type: Number,
			required: !1,
			default: 5,
			validator: (e) => e > 0
		},
		value: {
			type: Number,
			required: !1,
			default: 0
		},
		valueTextClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		valueTextInteger: {
			type: Boolean,
			required: !1,
			default: !1
		},
		width: {
			type: [Number, String],
			required: !1,
			default: 125
		}
	},
	setup(a) {
		let { widthPercent: o } = i(a), { valuePercent: s } = r(a, { widthPercent: o }), { circleStyles: c, cxCy: l, radius: u } = e(a, { widthPercent: o }), { svgTransform: d, svgViewBox: f } = n(a), { sizesLocal: p } = t(a);
		return {
			circleStyles: c,
			cxCy: l,
			radius: u,
			sizesLocal: p,
			svgTransform: d,
			svgViewBox: f,
			valuePercent: s,
			widthPercent: o
		};
	},
	render() {
		let e;
		return this.$slots.progressText ? e = o("span", { class: ["a_progress_circle__text", this.valueTextClass] }, [this.$slots.progressText && this.$slots.progressText({ valuePercent: this.valuePercent })]) : this.showValue && (e = o("span", { class: ["a_progress_circle__text", this.valueTextClass] }, this.valuePercent)), o("div", {
			class: "a_progress_circle",
			style: this.sizesLocal,
			role: "progressbar",
			...this.ariaLabel ? a({
				attr: "aria-label",
				placeholder: this.ariaLabel
			}) : {},
			"aria-valuenow": this.value,
			"aria-valuemin": this.min,
			"aria-valuemax": this.max
		}, [o("svg", {
			viewBox: this.svgViewBox,
			style: this.svgTransform
		}, [o("circle", {
			class: "a_progress_circle__base",
			cx: this.cxCy,
			cy: this.cxCy,
			r: this.radius,
			"stroke-width": this.strokeWidth
		}), o("circle", {
			class: ["a_progress_circle__scale", { a_progress_circle__scale_indeterminate: this.indeterminate }],
			cx: this.cxCy,
			cy: this.cxCy,
			r: this.radius,
			"stroke-width": this.strokeWidth,
			style: this.circleStyles
		})]), e]);
	}
};
export { s as default };
