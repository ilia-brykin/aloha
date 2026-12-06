import e from "../../svg/ACircle/ACircle.js";
import t from "../../svg/ARect/ARect.js";
import n from "./compositionAPI/SizesAPI.js";
import { h as r } from "vue";
//#region src/AScale/AScaleBalance/AScaleBalance.js
var i = {
	name: "AScaleBalance",
	props: {
		degree: {
			type: Number,
			required: !0
		},
		pipesWidth: {
			type: Number,
			required: !0
		},
		centerX: {
			type: Number,
			required: !0
		},
		yStandTop: {
			type: Number,
			required: !0
		},
		balanceWidth: {
			type: Number,
			required: !0
		},
		balanceCircleRadius: {
			type: Number,
			required: !0
		},
		balanceTopHeight: {
			type: Number,
			required: !0
		}
	},
	setup(e) {
		let { transformRotate: t, widthBalancePipe: r, xBalanceLeft: i, xBalanceRight: a, xBalanceTopHeight: o, yBalance: s, yBalanceCenter: c, yBalanceTopHeight: l } = n(e);
		return {
			transformRotate: t,
			widthBalancePipe: r,
			xBalanceLeft: i,
			xBalanceRight: a,
			xBalanceTopHeight: o,
			yBalance: s,
			yBalanceCenter: c,
			yBalanceTopHeight: l
		};
	},
	render() {
		return r("g", { transform: this.transformRotate }, [
			r(t, {
				width: this.pipesWidth,
				height: this.balanceTopHeight,
				x: this.xBalanceTopHeight,
				y: this.yBalanceTopHeight,
				rx: 1.3,
				ry: 1.3,
				fill: "currentColor"
			}),
			r(t, {
				width: this.widthBalancePipe,
				height: this.pipesWidth,
				x: this.xBalanceLeft,
				y: this.yBalance,
				rx: 1.3,
				ry: 1.3,
				fill: "currentColor"
			}),
			r(t, {
				width: this.widthBalancePipe,
				height: this.pipesWidth,
				x: this.xBalanceRight,
				y: this.yBalance,
				rx: 1.3,
				ry: 1.3,
				fill: "currentColor"
			}),
			r(e, {
				cx: this.centerX,
				cy: this.yBalanceCenter,
				r: this.balanceCircleRadius,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: this.pipesWidth
			})
		]);
	}
};
//#endregion
export { i as default };
