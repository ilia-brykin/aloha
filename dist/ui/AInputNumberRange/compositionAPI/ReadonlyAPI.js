import { computed as e, toRef as t } from "vue";
import { isUndefined as n } from "lodash-es";
//#region src/ui/AInputNumberRange/compositionAPI/ReadonlyAPI.js
function r(r) {
	let i = t(r, "readonlyDefault"), a = t(r, "readonlyDefaultMax"), o = t(r, "readonlyDefaultMin");
	return {
		readonlyDefaultMaxLocal: e(() => n(a.value) ? i.value : a.value),
		readonlyDefaultMinLocal: e(() => n(o.value) ? i.value : o.value)
	};
}
//#endregion
export { r as default };
