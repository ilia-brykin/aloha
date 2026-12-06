import { computed as e, toRef as t } from "vue";
import { isArray as n, isPlainObject as r, isString as i } from "lodash-es";
//#region src/ui/AErrors/AErrorsElement/compositionAPI/ErrorTypeAPI.js
function a(a) {
	let o = t(a, "error"), s = e(() => i(o.value));
	return {
		isErrorArray: e(() => n(o.value)),
		isErrorObject: e(() => r(o.value)),
		isErrorString: s
	};
}
//#endregion
export { a as default };
