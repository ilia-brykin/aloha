import { getTranslatedText as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import t from "./filterFloat.js";
import { isNaN as n, toNumber as r, toUpper as i } from "lodash-es";
//#region src/filters/filterFileSize.js
function a(a, { units: o = "kb", sourceUnits: s = "b", digits: c = 2 } = {}) {
	let l = 1024, u = [
		"b",
		"kb",
		"mb",
		"gb",
		"tb",
		"pb",
		"eb",
		"zb",
		"yb"
	], d = r(a);
	if (n(d)) return "";
	let f = u.indexOf(s), p = u.indexOf(o);
	if (f === -1) return "";
	let m = d * l ** f;
	p === -1 && (p = Math.floor(Math.log(m) / Math.log(l)), p < 0 && (p = 0), o = u[p]);
	let h = e({ placeholder: `_A_FILE_SIZE_${i(o)}_` });
	if (d === 0) return t(0, {
		suffix: h,
		digits: c
	});
	if (f === p) return t(d, {
		suffix: h,
		digits: c
	});
	let g = m / l ** Math.abs(p);
	return t(g, {
		suffix: h,
		digits: c
	});
}
//#endregion
export { a as default };
