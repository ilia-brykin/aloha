import { getTotalNestedCount as e } from "../../utils/utils.js";
import { computed as t, toRef as n } from "vue";
import { get as r, isArray as i, isNil as a, isPlainObject as o } from "lodash-es";
//#region src/ATable/compositionAPI/CountAPI.js
function s(s, { data: c = n(s, "data") } = {}) {
	let l = n(s, "countAllRows"), u = n(s, "isTree"), d = n(s, "keyChildren"), f = n(s, "keyCountAllRowsInData"), p = t(() => o(c.value)), m = t(() => i(c.value)), h = t(() => a(l.value) ? p.value ? +r(c.value, f.value) : m.value ? u.value ? e({
		array: c.value,
		keyChildren: d.value
	}) : c.value.length : c.value.length || 0 : l.value);
	return {
		countAllRowsLocal: h,
		countAllRowsSelectable: t(() => a(l.value) && u.value && m.value ? c.value.length : h.value)
	};
}
//#endregion
export { s as default };
