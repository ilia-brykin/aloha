import { isArray as e, isPlainObject as t } from "lodash-es";
//#region src/ui/AJsonEditor/utils/jsonPointer.js
function n(e) {
	return `${e}`.replace(/~/g, "~0").replace(/\//g, "~1");
}
function r(e) {
	return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
function i(e) {
	return e.map((e) => `/${n(e)}`).join("");
}
function a(e) {
	return e ? e.slice(1).split("/").map(r) : [];
}
function o(e, t = "") {
	return e.reduce((e, t) => Number.isInteger(t) ? `${e}[${t}]` : e ? `${e}.${t}` : `${t}`, t);
}
function s(n) {
	return e(n) || t(n);
}
function c(t, n) {
	let r = [], i = t;
	for (let t of n) {
		let n = e(i) ? Number(t) : t;
		r.push(n), i = i?.[n];
	}
	return r;
}
function l(e, t) {
	let n = e;
	for (let e of t) {
		if (!s(n) || !(e in n)) return;
		n = n[e];
	}
	return n;
}
function u(t, n, r) {
	if (e(t)) {
		let e = t.slice();
		return e[n] = r, e;
	}
	return {
		...t,
		[n]: r
	};
}
function d(e, t, n) {
	if (!t.length) return n;
	let [r, ...i] = t;
	return u(e, r, d(e[r], i, n));
}
function f(e, t, n) {
	let r = t.slice(0, -1);
	return d(e, r, n(l(e, r), t[t.length - 1]));
}
function p(t, n) {
	return f(t, n, (t, n) => {
		if (e(t)) return t.filter((e, t) => t !== n);
		let r = { ...t };
		return delete r[n], r;
	});
}
function m(t, n, { key: r, value: i, index: a, beforeKey: o, afterKey: s } = {}) {
	let c = l(t, n), u;
	if (e(c)) {
		let e = Number.isInteger(a) ? Math.max(0, Math.min(a, c.length)) : c.length;
		u = [
			...c.slice(0, e),
			i,
			...c.slice(e)
		];
	} else {
		let e = Object.entries(c).filter(([e]) => e !== r), t = e.length;
		o === void 0 ? s !== void 0 && (t = e.findIndex(([e]) => e === s) + 1) : t = e.findIndex(([e]) => e === o), t < 0 && (t = e.length), e.splice(t, 0, [r, i]), u = Object.fromEntries(e);
	}
	return d(t, n, u);
}
function h(e, t, n) {
	return f(e, t, (e, t) => Object.fromEntries(Object.entries(e).map(([e, r]) => [e === t ? n : e, r])));
}
function g(t, n, r) {
	let i = n.slice(0, -1), a = l(t, i), o = n[n.length - 1];
	if (e(a)) {
		let e = o + r;
		if (e < 0 || e >= a.length) return {
			document: t,
			tokens: n
		};
		let s = a.slice();
		return [s[o], s[e]] = [s[e], s[o]], {
			document: d(t, i, s),
			tokens: [...i, e]
		};
	}
	let s = Object.entries(a), c = s.findIndex(([e]) => e === o), u = c + r;
	return u < 0 || u >= s.length ? {
		document: t,
		tokens: n
	} : ([s[c], s[u]] = [s[u], s[c]], {
		document: d(t, i, Object.fromEntries(s)),
		tokens: n
	});
}
function _(e, t) {
	return e.length < t.length && e.every((e, n) => `${e}` == `${t[n]}`);
}
function v(e, t = "key") {
	if (!(t in e)) return t;
	let n = 1;
	for (; `${t}_${n}` in e;) n++;
	return `${t}_${n}`;
}
function y(e, t) {
	return e.length === t.length && t.every((t, n) => t === "*" || `${t}` == `${e[n]}`);
}
function b(n, r, i = []) {
	r(n, i), e(n) ? n.forEach((e, t) => b(e, r, [...i, t])) : t(n) && Object.keys(n).forEach((e) => b(n[e], r, [...i, e]));
}
//#endregion
export { n as escapeToken, l as getAt, v as getUniqueKey, m as insertAt, _ as isAncestor, s as isContainer, y as matchesPattern, g as moveSibling, c as normalizeTokens, a as parsePointer, p as removeAt, h as renameAt, d as setAt, o as toDotPath, i as toPointer, r as unescapeToken, b as walk };
