import { computed as e, toRef as t } from "vue";
import { isNil as n, isUndefined as r } from "lodash-es";
//#region src/ui/AInputNumber/compositionAPI/MinAPI.js
function i(i) {
	let a = t(i, "type"), o = t(i, "min");
	return { minLocal: e(() => {
		let e;
		return a.value === "integerNonNegative" ? e = 0 : a.value === "integerPositive" && (e = 1), (r(e) || !n(o.value) && o.value > e) && (e = o.value), e;
	}) };
}
//#endregion
export { i as default };
