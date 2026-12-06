import { computed as e, toRef as t } from "vue";
import { isArray as n, isString as r, size as i } from "lodash-es";
//#region src/ui/compositionApi/UiErrorsAPI.js
function a(a, { htmlIdLocal: o = e(() => "") }) {
	let s = t(a, "errors"), c = e(() => s.value ? r(s.value) ? !0 : n(s.value) ? !!i(s.value) : !1 : !1);
	return {
		errorsId: e(() => `${o.value}_errors_text`),
		isErrors: c
	};
}
//#endregion
export { a as default };
