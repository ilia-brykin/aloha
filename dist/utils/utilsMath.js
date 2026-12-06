import { isInteger as e } from "lodash-es";
//#region src/utils/utilsMath.js
function t(t) {
	return e(t) ? Math.abs(t % 2) === 1 : !1;
}
function n(t) {
	return e(t) ? t % 2 == 0 : !1;
}
function r(e, t) {
	if (t === 0) return Math.round(e);
	let n = String(e), r = n.indexOf(".");
	if (r === -1 || !n.replace(".", "").split("")[r + t]) return e;
	let i = n.length;
	return n.charAt(i - 1) === "5" && (n = `${n.slice(0, Math.max(0, i - 1))}6`), Number.parseFloat(Number(n).toFixed(t));
}
//#endregion
export { n as isEven, t as isOdd, r as toPrecision };
