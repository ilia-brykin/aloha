import { computed as e, toRef as t } from "vue";
import { isNumber as n, isUndefined as r } from "lodash-es";
//#region src/ui/AInputCurrency/compositionAPI/WidthAPI.js
function i(i) {
	let a = t(i, "inputWidth");
	return { inputWidthStyleValue: e(() => {
		let e = a.value;
		return n(a.value) && (e = `${a.value}px`), r(e) ? {} : { "--a_input_number_width": e };
	}) };
}
//#endregion
export { i as default };
