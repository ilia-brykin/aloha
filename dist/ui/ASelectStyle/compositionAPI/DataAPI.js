import { getComponentOption as e } from "../../../plugins/AComponentsPlugin.js";
import { SELECT_STYLE_CSS_CLASSES as t } from "../utils/cssClasses.js";
import { computed as n, toRef as r } from "vue";
import { filter as i, includes as a, isArray as o, isPlainObject as s } from "lodash-es";
//#region src/ui/ASelectStyle/compositionAPI/DataAPI.js
function c(c) {
	let l = r(c, "data"), u = r(c, "dataExtended"), d = r(c, "filterGroups");
	return { dataLocal: n(() => {
		if (l.value) return [...l.value, ...u.value];
		let n = [
			...t,
			...e("ASelectStyle", "cssClasses", []),
			...u.value
		];
		return d.value ? o(d.value) ? i(n, (e) => a(d.value, e.group)) : s(d.value) ? i(n, (e) => {
			let t = e.group, n = e.subGroup;
			if (t in d.value) return d.value[t] === !0 ? !0 : o(d.value[t]) ? a(d.value[t], n) : !1;
		}) : [] : n;
	}) };
}
//#endregion
export { c as default };
