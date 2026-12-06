import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { isString as i } from "lodash-es";
//#region src/ui/ADatepicker/compositionAPI/PlaceholderAPI.js
function a(a, { isInputFocused: o = n(!1), isLabelFloatLocal: s = t(() => !1), text: c = t(() => "") } = {}) {
	let l = r(a, "extra"), u = r(a, "placeholder"), d = r(a, "placeholdersDefault"), f = r(a, "range"), p = r(a, "timePrecision"), m = r(a, "type"), h = t(() => {
		let e = String(m.value).toLowerCase();
		return f.value ? "dateRange" : e === "time" ? p.value === "hour" ? "timeHour" : p.value === "minute" ? "timeMinute" : "timeSecond" : e === "datetime" ? p.value === "hour" ? "datetimeHour" : p.value === "minute" ? "datetimeMinute" : "datetimeSecond" : "date";
	}), g = t(() => !s.value || o.value || !!c.value);
	return { innerPlaceholder: t(() => {
		if (!g.value) return "";
		if (i(u.value)) return e({
			placeholder: u.value,
			extra: l.value
		}) || "";
		let t = d.value[h.value];
		return e({
			placeholder: t,
			extra: l.value
		}) || "";
	}) };
}
//#endregion
export { a as default };
