import { formatDate as e, toDate as t } from "../utils/utilsDate.js";
import { isFunction as n, isNil as r } from "lodash-es";
//#region src/filters/filterDate.js
var i = {
	date: () => "DD.MM.YYYY",
	datetime: () => "DD.MM.YYYY HH:mm",
	fullDate: () => "dddd, DD. MMMM YYYY, HH:mm",
	time: () => "HH:mm",
	timeWithSeconds: () => "HH:mm:ss"
};
function a(a, { format: o = "date", locale: s } = {}) {
	if (r(a) || a === "") return "";
	let c = t(a);
	return c ? (n(i[o]) && (o = i[o]()), e(c, o, { locale: s })) : a;
}
//#endregion
export { a as default };
