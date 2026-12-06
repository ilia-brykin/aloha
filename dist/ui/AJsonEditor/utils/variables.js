import { escapeRegExp as e, isArray as t, isPlainObject as n, isString as r } from "lodash-es";
//#region src/ui/AJsonEditor/utils/variables.js
var i = {
	open: "{{",
	close: "}}"
};
function a({ open: t, close: n } = i) {
	return RegExp(`${e(t)}\\s*([\\w.\\-\\[\\]$]+)\\s*${e(n)}`, "g");
}
function o(e, t = i) {
	return r(e) ? Array.from(e.matchAll(a(t)), (e) => ({
		name: e[1],
		start: e.index,
		end: e.index + e[0].length,
		raw: e[0]
	})) : [];
}
function s(e, t = i) {
	let n = o(e, t);
	return n.length === 1 && n[0].raw === `${e}`.trim() ? n[0].name : null;
}
function c(e, t = i) {
	let n = [], r = 0;
	return o(e, t).forEach((t) => {
		t.start > r && n.push({ text: e.slice(r, t.start) }), n.push({
			variable: t.name,
			raw: t.raw
		}), r = t.end;
	}), r < `${e}`.length && n.push({ text: e.slice(r) }), n;
}
function l(e, t = i) {
	return `${t.open} ${e} ${t.close}`;
}
function u(e, t) {
	if (e && Object.prototype.hasOwnProperty.call(e, t)) return {
		found: !0,
		value: e[t]
	};
	let n = e;
	for (let e of t.split(".")) {
		if (typeof n != "object" || !n || !(e in n)) return { found: !1 };
		n = n[e];
	}
	return {
		found: !0,
		value: n
	};
}
function d(e, o = {}, c = i) {
	if (t(e)) return e.map((e) => d(e, o, c));
	if (n(e)) return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, d(t, o, c)]));
	if (!r(e)) return e;
	let l = s(e, c);
	if (l) {
		let t = u(o, l);
		return t.found ? t.value : e;
	}
	return e.replace(a(c), (e, t) => {
		let n = u(o, t);
		return n.found ? typeof n.value == "object" && n.value !== null ? JSON.stringify(n.value) : `${n.value}` : e;
	});
}
function f(e, t, n = i) {
	let r = `${e}`.slice(0, t), a = r.lastIndexOf(n.open);
	if (a === -1 || r.indexOf(n.close, a) !== -1) return null;
	let o = r.slice(a + n.open.length);
	return /[^\w.\-[\]$\s]/.test(o) ? null : {
		query: o.trim(),
		start: a,
		end: t
	};
}
function p(e, t = []) {
	let n = null, r = Infinity;
	return t.forEach((t) => {
		let i = m(e, t);
		i < r && (r = i, n = t);
	}), r <= Math.max(2, Math.floor(e.length / 4)) ? n : null;
}
function m(e, t) {
	let n = Array.from({ length: t.length + 1 }, (e, t) => t);
	for (let r = 1; r <= e.length; r++) {
		let i = n[0];
		n[0] = r;
		for (let a = 1; a <= t.length; a++) {
			let o = n[a];
			n[a] = Math.min(n[a] + 1, n[a - 1] + 1, i + (e[r - 1] === t[a - 1] ? 0 : 1)), i = o;
		}
	}
	return n[t.length];
}
//#endregion
export { i as DEFAULT_VARIABLE_PATTERN, o as findVariables, l as formatVariable, p as getSimilarName, f as getVariableQuery, s as getWholeVariable, d as resolveVariables, c as splitVariables };
