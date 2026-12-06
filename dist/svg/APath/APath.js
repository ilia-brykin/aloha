import { h as e } from "vue";
//#region src/svg/APath/APath.js
var t = {
	name: "APath",
	props: {
		d: {
			type: String,
			required: !0,
			default: ""
		},
		fill: {
			type: String,
			required: !1,
			default: void 0
		},
		fillRule: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"evenodd",
				"inherit",
				"initial",
				"nonzero",
				"revert",
				"unset"
			].indexOf(e) !== -1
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
		return e("path", {
			d: this.d,
			fill: this.fill,
			fillRule: this.fillRule,
			stroke: this.stroke,
			strokeWidth: this.strokeWidth
		});
	}
};
//#endregion
export { t as default };
