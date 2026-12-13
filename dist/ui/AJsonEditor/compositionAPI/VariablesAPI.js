import { DEFAULT_VARIABLE_PATTERN as e } from "../utils/variables.js";
import { computed as t, ref as n, toRef as r, watch as i } from "vue";
import { isArray as a, isFunction as o } from "lodash-es";
//#region src/ui/AJsonEditor/compositionAPI/VariablesAPI.js
function s(s) {
	let c = r(s, "variables"), l = r(s, "variablePattern"), u = n([]), d = t(() => ({
		...e,
		...l.value || {}
	}));
	return i(c, async (e) => {
		a(e) ? u.value = e : o(e) ? u.value = await e({ query: "" }) || [] : u.value = [];
	}, { immediate: !0 }), {
		findVariables: (e = "", t = (e) => e) => {
			let n = e.trim().toLowerCase();
			return u.value.filter((e) => !n || e.name.toLowerCase().includes(n) || `${t(e.label || "")}`.toLowerCase().includes(n));
		},
		hasVariables: t(() => u.value.length > 0),
		variablePattern: d,
		variablesByName: t(() => new Map(u.value.map((e) => [e.name, e]))),
		variablesList: u
	};
}
//#endregion
export { s as default };
