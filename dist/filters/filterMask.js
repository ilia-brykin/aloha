import { isNil as e, max as t, toString as n } from "lodash-es";
//#region src/filters/filterMask.js
function r(r, { chars: i = 4, mask: a = "*" } = {}) {
	if (e(r)) return "";
	let o = n(r);
	if (o.length <= i) return o;
	let s = t([i, 0]);
	return `${a.repeat(o.length - s)}${s === 0 ? "" : o.slice(-s)}`;
}
//#endregion
export { r as default };
