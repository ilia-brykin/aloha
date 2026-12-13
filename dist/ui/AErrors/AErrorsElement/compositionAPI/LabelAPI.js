import { AKeyLabel as e } from "../../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { isArray as r, isPlainObject as i, isString as a } from "lodash-es";
//#region src/ui/AErrors/AErrorsElement/compositionAPI/LabelAPI.js
function o(o) {
	let s = n(o, "errorLabels");
	return {
		currentLabel: t(() => a(s.value) ? s.value : i(s.value) ? s.value[e] : ""),
		isErrorLabelsArray: t(() => r(s.value))
	};
}
//#endregion
export { o as default };
