import { computed as e, toRef as t } from "vue";
import { isUndefined as n } from "lodash-es";
// src/ui/ADatepickerRange/compositionAPI/ReadonlyAPI.js
function r(r) {
	let i = t(r, "readonlyDefault"), a = t(r, "readonlyDefaultFrom"), o = t(r, "readonlyDefaultUntil");
	return {
		readonlyDefaultFromLocal: e(() => n(a.value) ? i.value : a.value),
		readonlyDefaultUntilLocal: e(() => n(o.value) ? i.value : o.value)
	};
}
export { r as default };
