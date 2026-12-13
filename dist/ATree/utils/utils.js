import { get as e, isArray as t, isFunction as n, isNil as r, isPlainObject as i, toLower as a } from "lodash-es";
//#region src/ATree/utils/utils.js
function o({ item: t, key: i }) {
	if (n(i)) return i({ item: t });
	if (!(r(i) || i === "")) return e(t, i);
}
function s(e) {
	return e === null ? "null" : t(e) ? "array" : i(e) ? "object" : typeof e;
}
function c(e, t = "$") {
	let n = s(e);
	return n !== "object" && n !== "array" ? [] : (n === "array" ? e.map((e, t) => [t, e]) : Object.keys(e).map((t) => [t, e[t]])).map(([e, r]) => {
		let i = s(r), a = i === "object" || i === "array", o = n === "array" ? `${t}[${e}]` : /^[A-Za-z_$][\w$]*$/.test(e) ? `${t}.${e}` : `${t}[${JSON.stringify(e)}]`;
		return {
			id: o,
			label: String(e),
			jsonKey: e,
			jsonPath: o,
			jsonType: i,
			jsonValue: r,
			jsonSize: a ? Object.keys(r).length : void 0,
			children: a ? c(r, o) : void 0
		};
	});
}
function l({ jsonType: e, jsonValue: t }) {
	return e === "string" ? JSON.stringify(t) : e === "object" ? `{${Object.keys(t).length}}` : e === "array" ? `[${t.length}]` : String(t);
}
function u({ text: e = "", searchModel: t = "" }) {
	let n = String(e), r = a(t);
	if (!r) return [{
		text: n,
		isMatch: !1
	}];
	let i = [], o = a(n), s = 0, c = o.indexOf(r);
	for (; c !== -1;) c > s && i.push({
		text: n.slice(s, c),
		isMatch: !1
	}), i.push({
		text: n.slice(c, c + r.length),
		isMatch: !0
	}), s = c + r.length, c = o.indexOf(r, s);
	return s < n.length && i.push({
		text: n.slice(s),
		isMatch: !1
	}), i;
}
//#endregion
export { u as getHighlightParts, o as getItemValue, c as getItemsFromJson, s as getJsonType, l as getJsonValueText };
