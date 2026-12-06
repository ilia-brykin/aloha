import { h as e } from "vue";
//#region src/svg/ACircle/ACircle.js
var t = {
	name: "ACircle",
	props: {
		cx: {
			type: [Number, String],
			required: !0
		},
		cy: {
			type: [Number, String],
			required: !0
		},
		r: {
			type: [Number, String],
			required: !1,
			default: 0
		},
		fill: {
			type: String,
			required: !1,
			default: void 0
		},
		stroke: {
			type: String,
			required: !1,
			default: void 0
		},
		strokeWidth: {
			type: [Number, String],
			required: !1,
			default: void 0
		}
	},
	render() {
		return e("circle", {
			cx: this.cx,
			cy: this.cy,
			r: this.r,
			fill: this.fill,
			stroke: this.stroke,
			"stroke-width": this.strokeWidth
		});
	}
};
//#endregion
export { t as default };
