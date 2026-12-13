import { toLower as e, toString as t } from "lodash-es";
//#region src/ui/ACombobox/utils/text.js
var n = /\p{Diacritic}/gu;
function r(r, { ignoreDiacritics: i = !0 } = {}) {
	let a = t(r), o = "", s = [];
	for (let t = 0; t < a.length; t++) {
		let r = e(a[t]);
		i && (r = r.normalize("NFD").replace(n, ""));
		for (let e = 0; e < r.length; e++) s.push(t);
		o += r;
	}
	return {
		folded: o,
		map: s
	};
}
function i(e, t, { filterMode: n = "contains", ignoreDiacritics: i = !0 } = {}) {
	let a = r(t, { ignoreDiacritics: i }).folded, o = r(e, { ignoreDiacritics: i }).folded;
	return n === "startsWith" ? o.startsWith(a) : o.includes(a);
}
function a(e, n, { filterMode: i = "contains", ignoreDiacritics: a = !0 } = {}) {
	let o = t(e), s = r(n, { ignoreDiacritics: a }).folded;
	if (!s) return [{
		text: o,
		isMatch: !1
	}];
	let { folded: c, map: l } = r(o, { ignoreDiacritics: a }), u = [], d = c.indexOf(s);
	for (; d !== -1 && !(i === "startsWith" && d !== 0 || (u.push([l[d], l[d + s.length - 1] + 1]), i === "startsWith"));) d = c.indexOf(s, d + s.length);
	let f = [], p = 0;
	return u.forEach(([e, t]) => {
		e > p && f.push({
			text: o.slice(p, e),
			isMatch: !1
		}), f.push({
			text: o.slice(e, t),
			isMatch: !0
		}), p = t;
	}), p < o.length && f.push({
		text: o.slice(p),
		isMatch: !1
	}), f;
}
//#endregion
export { r as foldText, a as getHighlightParts, i as isMatch };
