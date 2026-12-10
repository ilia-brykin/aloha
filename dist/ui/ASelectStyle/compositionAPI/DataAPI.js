import { SELECT_STYLE_CSS_CLASSES as e } from "../utils/cssClasses.js";
import { getComponentOption as t } from "../../../plugins/AComponentsPlugin.js";
import { computed as n, toRef as r } from "vue";
import { filter as i, includes as a, isArray as o, isPlainObject as s } from "lodash-es";
// src/ui/ASelectStyle/compositionAPI/DataAPI.js
function c(c) {
	let l = r(c, "data"), u = r(c, "dataExtended"), d = r(c, "filterGroups");
	return { dataLocal: n(() => {
		if (l.value) return [...l.value, ...u.value];
		let n = [
			...e,
			...t("ASelectStyle", "cssClasses", []),
			...u.value
		];
		return d.value ? o(d.value) ? i(n, (e) => a(d.value, e.group)) : s(d.value) ? i(n, (e) => {
			let t = e.group, n = e.subGroup;
			if (t in d.value) return d.value[t] === !0 ? !0 : o(d.value[t]) ? a(d.value[t], n) : !1;
		}) : [] : n;
	}) };
}
export { c as default };
