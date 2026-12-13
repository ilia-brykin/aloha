import { isNil as e, toString as t } from "lodash-es";
//#region src/filters/filterLimitTo.js
function n(n, { limit: r = 30, maxThreeDots: i = !0 } = {}) {
	if (e(n)) return "";
	let a = t(n);
	if (a.length <= r) return a;
	if (i) {
		let e = a.slice(0, r).trimEnd(), t = "...", n = !0;
		for (let r = e.length - 1; r > e.length - 4 && e[r] === "." && n; r--) t = t.slice(0, -1), n = !0;
		return `${e}${t}`;
	}
	return `${a.substring(0, r)}...`;
}
//#endregion
export { n as default };
