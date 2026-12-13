import { isBrowser as e } from "./isBrowser.js";
import { every as t, forEach as n, get as r, isArray as i, isNull as a, isNumber as o, isPlainObject as s, isString as c, iteratee as l, orderBy as u, sortBy as d, toString as f } from "lodash-es";
import p from "dompurify";
//#region src/utils/utils.js
var m = p, h = p.sanitize;
function g(t) {
	return e() ? p.sanitize(_(t), { ADD_ATTR: ["target"] }) : t;
}
function _(e) {
	return o(e) ? f(e) : e;
}
function v(e) {
	return !i(e) || !e.length ? !1 : t(e, c);
}
function y(e) {
	return !i(e) || !e.length ? !1 : t(e, i);
}
function b(e) {
	let t = Object.keys(e);
	return t.length === 0 ? "" : `<ul class="a_list_without_styles">${t.map((t) => `<li>${e[t]}</li>`).join("")}</ul>`;
}
function x({ array: e, keyChildren: t }) {
	return S({
		array: e,
		keyChildren: t,
		count: 0
	});
}
function S({ array: e, keyChildren: t, count: a = 0 }) {
	return i(e) && n(e, (e) => {
		a++, a = S({
			array: r(e, t),
			keyChildren: t,
			count: a
		});
	}), a;
}
function C(t) {
	return e() ? new DOMParser().parseFromString(t, "text/html").body.textContent || "" : t;
}
function w(e, ...t) {
	let n = { caseSensitive: !1 };
	t.length && s(t[t.length - 1]) && "caseSensitive" in t[t.length - 1] && (n = {
		...n,
		...t.pop()
	});
	let r = O(t);
	if (n.caseSensitive) return d(e, ...r);
	let i = (r.length > 0 ? r : [void 0]).map((e) => k(e, n));
	return d(e, ...i);
}
function T(e, ...t) {
	let n = { caseSensitive: !1 };
	t.length && s(t[t.length - 1]) && "caseSensitive" in t[t.length - 1] && (n = {
		...n,
		...t.pop()
	});
	let r = t[0], i = t[1], a = E(r), o = D(i);
	if (n.caseSensitive) return u(e, a.length ? a : [void 0], o);
	let c = (a.length ? a : [void 0]).map((e) => k(e, n));
	return u(e, c, o);
}
function E(e) {
	return a(e) ? [] : i(e) ? e : [e];
}
function D(e) {
	return a(e) ? [] : i(e) ? e : [e];
}
function O(e) {
	return !e || e.length === 0 ? [] : e.length === 1 && i(e[0]) ? e[0] : e;
}
function k(e, t) {
	let n = l(e);
	return (...e) => A(n(...e), t);
}
function A(e, { caseSensitive: t }) {
	return t ? e : typeof e == "string" ? e.toLocaleLowerCase() : e;
}
//#endregion
export { T as aOrderBy, w as aSortBy, b as createListFromObject, m as dompurify, C as extractTextFromHtml, x as getTotalNestedCount, y as isArrayOfArrays, v as isArrayOfStrings, h as sanitize, g as sanitizeLocal };
