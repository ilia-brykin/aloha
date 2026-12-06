import { toDayKey as e } from "../utils/utils.js";
import { computed as t, toRef as n } from "vue";
import { isArray as r, isFunction as i } from "lodash-es";
//#region src/ACalendar/compositionAPI/DisabledAPI.js
function a(a) {
	let o = n(a, "disabledDates"), s = n(a, "maxDate"), c = n(a, "minDate"), l = t(() => e(c.value)), u = t(() => e(s.value)), d = t(() => new Set(r(o.value) ? o.value.map(e).filter(Boolean) : []));
	return { isDayDisabled: (e) => e ? l.value && e < l.value || u.value && e > u.value ? !0 : i(o.value) ? !!o.value(e) : d.value.has(e) : !1 };
}
//#endregion
export { a as default };
