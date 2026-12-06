import e from "./AScaleBalance/AScaleBalance.js";
import t from "./AScaleBowl/AScaleBowl.js";
import n from "./AScaleBowlDefs/AScaleBowlDefs.js";
import r from "./AScaleStand/AScaleStand.js";
import i from "./compositionAPI/ClassAPI.js";
import a from "./compositionAPI/DegreeAPI.js";
import o from "./compositionAPI/SizesAPI.js";
import { h as s } from "vue";
//#region src/AScale/AScale.js
var c = {
	name: "AScale",
	props: {
		balanceCircleRadius: {
			type: Number,
			required: !1,
			default: 3.5
		},
		balanceTopHeight: {
			type: Number,
			required: !1,
			default: 6
		},
		balanceWidth: {
			type: Number,
			required: !1,
			default: 60
		},
		bowlRadius: {
			type: Number,
			required: !1,
			default: 12.6
		},
		bowlThreadHeight: {
			type: Number,
			required: !1,
			default: 20
		},
		bowlThreadPaddingX: {
			type: Number,
			required: !1,
			default: 4
		},
		bowlThreadStrokeWidth: {
			type: Number,
			required: !1,
			default: 2
		},
		bowlThreadWidth: {
			type: Number,
			required: !1,
			default: 16
		},
		bowlWidth: {
			type: Number,
			required: !1,
			default: 25
		},
		classNegative: {
			type: String,
			required: !1,
			default: void 0
		},
		classNeutral: {
			type: String,
			required: !1,
			default: void 0
		},
		classPositive: {
			type: String,
			required: !1,
			default: void 0
		},
		maxDegree: {
			type: Number,
			required: !1,
			default: 30
		},
		pipesWidth: {
			type: Number,
			required: !1,
			default: 3
		},
		standHeight: {
			type: Number,
			required: !1,
			default: 46
		},
		standWidth: {
			type: Number,
			required: !1,
			default: 70
		},
		value: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => e >= -100 && e <= 100
		},
		viewBoxHeight: {
			type: Number,
			required: !1,
			default: 80
		},
		viewBoxWidth: {
			type: Number,
			required: !1,
			default: 100
		}
	},
	setup(e) {
		let { degree: t } = a(e), { cssClass: n } = i(e), { centerX: r, viewBoxLocal: s, yStandBottom: c, yStandTop: l } = o(e);
		return {
			centerX: r,
			cssClass: n,
			degree: t,
			viewBoxLocal: s,
			yStandBottom: c,
			yStandTop: l
		};
	},
	render() {
		return s("div", { class: this.cssClass }, [s("svg", {
			viewBox: this.viewBoxLocal,
			version: "1.1",
			xmlns: "http://www.w3.org/2000/svg"
		}, [
			s(n, {
				bowlThreadStrokeWidth: this.bowlThreadStrokeWidth,
				bowlThreadWidth: this.bowlThreadWidth,
				bowlThreadHeight: this.bowlThreadHeight,
				bowlThreadPaddingX: this.bowlThreadPaddingX,
				bowlWidth: this.bowlWidth,
				bowlRadius: this.bowlRadius
			}),
			s(e, {
				degree: this.degree,
				pipesWidth: this.pipesWidth,
				yStandTop: this.yStandTop,
				centerX: this.centerX,
				balanceWidth: this.balanceWidth,
				balanceCircleRadius: this.balanceCircleRadius,
				balanceTopHeight: this.balanceTopHeight
			}),
			s(r, {
				standWidth: this.standWidth,
				standHeight: this.standHeight,
				pipesWidth: this.pipesWidth,
				centerX: this.centerX,
				yStandBottom: this.yStandBottom,
				yStandTop: this.yStandTop
			}),
			s(t, {
				direction: "left",
				degree: this.degree,
				balanceWidth: this.balanceWidth,
				balanceCircleRadius: this.balanceCircleRadius,
				yStandTop: this.yStandTop,
				bowlThreadHeight: this.bowlThreadHeight,
				pipesWidth: this.pipesWidth,
				centerX: this.centerX,
				bowlWidth: this.bowlWidth
			}),
			s(t, {
				direction: "right",
				degree: this.degree,
				balanceWidth: this.balanceWidth,
				balanceCircleRadius: this.balanceCircleRadius,
				yStandTop: this.yStandTop,
				bowlThreadHeight: this.bowlThreadHeight,
				pipesWidth: this.pipesWidth,
				centerX: this.centerX,
				bowlWidth: this.bowlWidth
			})
		])]);
	}
};
//#endregion
export { c as default };
