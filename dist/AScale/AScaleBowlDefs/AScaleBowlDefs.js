import e from "../../svg/APath/APath.js";
import t from "../../svg/APolyline/APolyline.js";
import n from "./compositionAPI/SizesAPI.js";
import { h as r } from "vue";
//#region src/AScale/AScaleBowlDefs/AScaleBowlDefs.js
var i = {
	name: "AScaleBowlDefs",
	props: {
		bowlThreadStrokeWidth: {
			type: Number,
			required: !0
		},
		bowlThreadWidth: {
			type: Number,
			required: !0
		},
		bowlThreadHeight: {
			type: Number,
			required: !0
		},
		bowlThreadPaddingX: {
			type: Number,
			required: !0
		},
		bowlWidth: {
			type: Number,
			required: !0
		},
		bowlRadius: {
			type: Number,
			required: !0
		}
	},
	setup(e) {
		let { bowlD: t, bowlThreadPoints: r } = n(e);
		return {
			bowlD: t,
			bowlThreadPoints: r
		};
	},
	render() {
		return r("defs", {}, [r("g", { id: "scale_bowl" }, [r(t, {
			points: this.bowlThreadPoints,
			strokeWidth: this.bowlThreadStrokeWidth
		}), r(e, {
			d: this.bowlD,
			fill: "currentColor"
		})])]);
	}
};
//#endregion
export { i as default };
