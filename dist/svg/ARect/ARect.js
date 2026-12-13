import { h as e } from "vue";
//#region src/svg/ARect/ARect.js
var t = {
	name: "ARect",
	props: {
		width: {
			type: [Number, String],
			required: !0
		},
		height: {
			type: [Number, String],
			required: !0
		},
		x: {
			type: [Number, String],
			required: !0
		},
		y: {
			type: [Number, String],
			required: !0
		},
		rx: {
			type: [Number, String],
			required: !1,
			default: 0
		},
		ry: {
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
		return e("rect", {
			width: this.width,
			height: this.height,
			x: this.x,
			y: this.y,
			rx: this.rx,
			ry: this.ry,
			fill: this.fill,
			stroke: this.stroke,
			strokeWidth: this.strokeWidth
		});
	}
};
//#endregion
export { t as default };
