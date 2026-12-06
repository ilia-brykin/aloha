import { AFormPluginOptions as e } from "../../plugins/AFormPlugin.js";
import { computed as t, toRef as n } from "vue";
import { isBoolean as r } from "lodash-es";
//#region src/ui/compositionApi/UiLabelPositionAPI.js
var i = [
	"float",
	"inset",
	"top"
];
function a(e) {
	return i.indexOf(e) !== -1;
}
function o(e) {
	return e ? "float" : "top";
}
function s(i) {
	let s = n(i, "isLabelFloat"), c = n(i, "labelPosition"), l = t(() => a(c.value) ? c.value : r(s.value) ? o(s.value) : a(e.labelPosition) ? e.labelPosition : "float");
	return {
		isLabelFloatLocal: t(() => l.value !== "top"),
		isLabelInset: t(() => l.value === "inset"),
		labelPositionLocal: l
	};
}
//#endregion
export { i as LABEL_POSITIONS, s as default, a as isLabelPosition };
