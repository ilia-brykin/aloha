import { isContainer as e, toPointer as t } from "./jsonPointer.js";
import { getJsonType as n } from "./types.js";
import { isArray as r } from "lodash-es";
//#region src/ui/AJsonEditor/utils/flatten.js
function i(i, { expanded: a = /* @__PURE__ */ new Set(), filter: o = null, hiddenPaths: s = [], pageSize: c = Infinity, pageLimits: l = {}, rootName: u = "root" } = {}) {
	let d = [], f = new Set(s), p = ({ value: i, tokens: s, key: u, level: m, posinset: h, setsize: g, parentPointer: _ }) => {
		let v = t(s);
		if (f.has(v) || o && !o.has(v)) return;
		let y = e(i), b = y ? r(i) ? i.map((e, t) => t) : Object.keys(i) : [], x = y && a.has(v);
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
			type: n(i),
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
function a(n, i = Infinity) {
	let a = [], o = (n, s) => {
		!e(n) || s.length >= i || (a.push(t(s)), (r(n) ? n.map((e, t) => t) : Object.keys(n)).forEach((e) => o(n[e], [...s, e])));
	};
	return o(n, []), a;
}
function o(e) {
	return e.map((n, r) => t(e.slice(0, r)));
}
//#endregion
export { i as flattenRows, o as getAncestorPointers, a as getContainerPointers };
