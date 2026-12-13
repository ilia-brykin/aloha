import { formatDate as e, parseDateByFormat as t } from "../../../utils/utilsDate.js";
//#region src/ui/ADatepicker/utils/index.js
function n(e) {
	return Object.prototype.toString.call(e) === "[object Object]";
}
function r(e) {
	return e instanceof Date;
}
function i(e) {
	return e != null && !isNaN(new Date(e).getTime());
}
function a(e) {
	return Array.isArray(e) && e.length === 2 && i(e[0]) && i(e[1]) && new Date(e[1]).getTime() >= new Date(e[0]).getTime();
}
function o(t, n, r) {
	if (!t) return "";
	try {
		return e(t, n, { locale: r });
	} catch {
		return "";
	}
}
function s(n, r, i, a) {
	try {
		let o = t(n, i, { locale: a });
		return o ? e(o, r, { locale: a }) : null;
	} catch {
		return null;
	}
}
//#endregion
export { o as formatDate, r as isDateObject, n as isPlainObject, i as isValidDate, a as isValidRangeDate, s as parseDate };
