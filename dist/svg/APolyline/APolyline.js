import e from "../compositionAPI/PointsAPI.js";
import { h as t } from "vue";
//#region src/svg/APolyline/APolyline.js
var n = {
	name: "APolyline",
	props: {
		points: {
			type: [Array, String],
			required: !0,
			default: []
		},
		fill: {
			type: String,
			required: !1,
			default: "none"
		},
		stroke: {
			type: String,
			required: !1,
			default: "currentColor"
		},
		strokeWidth: {
			type: [Number, String],
			required: !1,
			default: void 0
		}
	},
	setup(t) {
		let { pointsLocal: n } = e(t);
		return { pointsLocal: n };
	},
	render() {
		return t("polyline", {
			points: this.pointsLocal,
			fill: this.fill,
			stroke: this.stroke,
			"stroke-width": this.strokeWidth
		});
	}
};
//#endregion
export { n as default };
