import e from "../../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
import { isNil as r } from "lodash-es";
//#region src/ui/AJson/compositionAPI/ReadonlyAPI.js
function i(i) {
	let a = n(i, "modelValue"), o = n(i, "readonlyDefault"), { filterJson: s } = e();
	return { modelValueReadonly: t(() => r(a.value) || a.value === "" ? o.value : s(a.value)) };
}
//#endregion
export { i as default };
