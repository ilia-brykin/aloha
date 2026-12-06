import { isNil as e, toString as t } from "lodash-es";
//#region src/filters/filterTruncateMiddle.js
function n(n, { start: r = 6, end: i = 4, separator: a = "…" } = {}) {
	if (e(n)) return "";
	let o = Array.from(t(n)), s = Math.max(0, r), c = Math.max(0, i);
	return o.length <= s + c + Array.from(a).length ? o.join("") : `${o.slice(0, s).join("")}${a}${c > 0 ? o.slice(-c).join("") : ""}`;
}
//#endregion
export { n as default };
