import { isNil as e, toString as t, toUpper as n } from "lodash-es";
//#region src/filters/filterInitials.js
var r = /[\p{L}\p{N}]/u;
function i(i, { limit: a = 2, isUppercase: o = !0 } = {}) {
	if (e(i) || a < 1) return "";
	let s = t(i).split(/[\s\-_.,;]+/).map((e) => e.match(r)?.[0]).filter(Boolean), c = s;
	a === 1 ? c = s.slice(0, 1) : s.length > a && (c = [...s.slice(0, a - 1), s[s.length - 1]]);
	let l = c.join("");
	return o ? n(l) : l;
}
//#endregion
export { i as default };
