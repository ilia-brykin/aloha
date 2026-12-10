import { getJsonType as e } from "./types.js";
import { isContainer as t, toPointer as n } from "./jsonPointer.js";
import { isArray as r } from "lodash-es";
// src/ui/AJsonEditor/utils/flatten.js
function i(i, { expanded: a = /* @__PURE__ */ new Set(), filter: o = null, hiddenPaths: s = [], pageSize: c = Infinity, pageLimits: l = {}, rootName: u = "root" } = {}) {
	let d = [], f = new Set(s), p = ({ value: i, tokens: s, key: u, level: m, posinset: h, setsize: g, parentPointer: _ }) => {
		let v = n(s);
		if (f.has(v) || o && !o.has(v)) return;
		let y = t(i), b = y ? r(i) ? i.map((e, t) => t) : Object.keys(i) : [], x = y && a.has(v);
		if (d.push({
			childCount: b.length,
			isContainer: y,
			isExpanded: x,
			isIndex: Number.isInteger(u),
			key: u,
			level: m,
			parentPointer: _,
			pointer: v,
			posinset: h,
			setsize: g,
			tokens: s,
			type: e(i),
			value: i
		}), !x) return;
		let S = l[v] || c;
		b.slice(0, S).forEach((e, t) => {
			p({
				value: i[e],
				tokens: [...s, e],
				key: e,
				level: m + 1,
				posinset: t + 1,
				setsize: b.length,
				parentPointer: v
			});
		}), b.length > S && d.push({
			isMore: !0,
			level: m + 1,
			parentPointer: v,
			pointer: `${v}/~more`,
			rest: b.length - S,
			tokens: s
		});
	};
	return p({
		value: i,
		tokens: [],
		key: u,
		level: 1,
		posinset: 1,
		setsize: 1,
		parentPointer: null
	}), d;
}
function a(e, i = Infinity) {
	let a = [], o = (e, s) => {
		!t(e) || s.length >= i || (a.push(n(s)), (r(e) ? e.map((e, t) => t) : Object.keys(e)).forEach((t) => o(e[t], [...s, t])));
	};
	return o(e, []), a;
}
function o(e) {
	return e.map((t, r) => n(e.slice(0, r)));
}
export { i as flattenRows, o as getAncestorPointers, a as getContainerPointers };
