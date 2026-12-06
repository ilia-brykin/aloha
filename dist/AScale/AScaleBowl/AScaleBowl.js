import e from "./compositionAPI/SizesAPI.js";
import { h as t } from "vue";
//#region src/AScale/AScaleBowl/AScaleBowl.js
var n = {
	name: "AScaleBowl",
	props: {
		direction: {
			type: String,
			required: !0,
			validator: (e) => ["left", "right"].indexOf(e) !== -1
		},
		degree: {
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
		yStandTop: {
			type: Number,
			required: !0
		},
		bowlThreadHeight: {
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
		bowlWidth: {
			type: Number,
			required: !0
		}
	},
	setup(t) {
		let { x: n, y: r } = e(t);
		return {
			x: n,
			y: r
		};
	},
	render() {
		return t("use", {
			x: this.x,
			y: this.y,
			"xlink:href": "#scale_bowl"
		});
	}
};
//#endregion
export { n as default };
