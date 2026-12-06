import e from "../../svg/ARect/ARect.js";
import t from "./compositionAPI/SizesAPI.js";
import { h as n } from "vue";
//#region src/AScale/AScaleStand/AScaleStand.js
var r = {
	name: "AScaleStand",
	props: {
		pipesWidth: {
			type: Number,
			required: !0
		},
		standWidth: {
			type: Number,
			required: !0
		},
		standHeight: {
			type: Number,
			required: !0
		},
		yStandBottom: {
			type: Number,
			required: !0
		},
		yStandTop: {
			type: Number,
			required: !0
		},
		centerX: {
			type: Number,
			required: !0
		}
	},
	setup(e) {
		let { xBottom: n, xTop: r } = t(e);
		return {
			xBottom: n,
			xTop: r
		};
	},
	render() {
		return n("g", null, [n(e, {
			width: this.pipesWidth,
			height: this.standHeight,
			x: this.xTop,
			y: this.yStandTop,
			rx: 1.3,
			ry: 1.3,
			fill: "currentColor"
		}), n(e, {
			width: this.standWidth,
			height: this.pipesWidth,
			x: this.xBottom,
			y: this.yStandBottom,
			rx: 1.3,
			ry: 1.3,
			fill: "currentColor"
		})]);
	}
};
//#endregion
export { r as default };
