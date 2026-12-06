import { toPrecision as e } from "../../../utils/utilsMath.js";
import { toRef as t } from "vue";
import { isNumber as n } from "lodash-es";
//#region src/ui/AInputCurrency/compositionAPI/VerifyAPI.js
function r(r) {
	let i = t(r, "step"), a = t(r, "decimalPartLength");
	return { ensurePrecision: ({ value: t, currentValue: r, coefficient: o = 1 }) => n(t) ? e(t + i.value * o, a.value).toString() : r };
}
//#endregion
export { r as default };
