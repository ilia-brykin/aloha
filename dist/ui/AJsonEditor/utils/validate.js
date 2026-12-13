import { matchesPattern as e, parsePointer as t, toPointer as n, walk as r } from "./jsonPointer.js";
import { getJsonType as i } from "./types.js";
import { isArray as a, isEqual as o, isPlainObject as s, uniqWith as c } from "lodash-es";
//#region src/ui/AJsonEditor/utils/validate.js
function l(e, t, n, r = "error") {
	return {
		pointer: e,
		level: r,
		message: t,
		extra: n
	};
}
function u(e, t) {
	return t === "integer" ? Number.isInteger(e) : i(e) === t;
}
function d(e, r, i) {
	let d = [], f = r.level || "error", p = (e, t) => d.push(l(i, r.message || e, t, f));
	if (e === void 0) return d;
	let m = r.type ? [].concat(r.type) : [];
	if (m.length && !m.some((t) => u(e, t))) return p("_A_JSON_EDITOR_ERROR_TYPE_", { type: m.join(" / ") }), d;
	if (r.integer && !Number.isInteger(e) && p("_A_JSON_EDITOR_ERROR_INTEGER_"), r.enum && !r.enum.some((t) => o(t, e)) && p("_A_JSON_EDITOR_ERROR_ENUM_", { values: r.enum.map((e) => JSON.stringify(e)).join(", ") }), typeof e == "number") {
		let t = r.min ?? r.minimum, n = r.max ?? r.maximum;
		t !== void 0 && e < t && p("_A_JSON_EDITOR_ERROR_MIN_", { min: t }), n !== void 0 && e > n && p("_A_JSON_EDITOR_ERROR_MAX_", { max: n });
	}
	return typeof e == "string" && (r.minLength !== void 0 && e.length < r.minLength && p("_A_JSON_EDITOR_ERROR_MIN_LENGTH_", { min: r.minLength }), r.maxLength !== void 0 && e.length > r.maxLength && p("_A_JSON_EDITOR_ERROR_MAX_LENGTH_", { max: r.maxLength }), r.pattern && !new RegExp(r.pattern).test(e) && p("_A_JSON_EDITOR_ERROR_PATTERN_")), a(e) && (r.minItems !== void 0 && e.length < r.minItems && p("_A_JSON_EDITOR_ERROR_MIN_ITEMS_", { min: r.minItems }), r.maxItems !== void 0 && e.length > r.maxItems && p("_A_JSON_EDITOR_ERROR_MAX_ITEMS_", { max: r.maxItems }), r.uniqueItems && c(e, o).length !== e.length && p("_A_JSON_EDITOR_ERROR_UNIQUE_")), s(e) && ((a(r.required) ? r.required : []).filter((t) => !(t in e)).forEach((e) => {
		d.push(l(i, "_A_JSON_EDITOR_ERROR_REQUIRED_KEY_", { key: e }, f));
	}), r.additionalKeys === !1 && a(r.keys) && Object.keys(e).filter((e) => !r.keys.includes(e)).forEach((e) => {
		d.push(l(n([...t(i), e]), "_A_JSON_EDITOR_ERROR_KEY_NOT_ALLOWED_", { key: e }, f));
	})), d;
}
function f(i, a = {}, { skip: o = () => !1 } = {}) {
	let s = [];
	return Object.entries(a).forEach(([a, c]) => {
		let u = t(a), f = !1;
		if (r(i, (t, r) => {
			e(r, u) && (f = !0, o(t) || s.push(...d(t, c, n(r))));
		}), c.required === !0 && !f && !u.includes("*")) {
			let e = n(u.slice(0, -1));
			s.push(l(e, c.message || "_A_JSON_EDITOR_ERROR_REQUIRED_KEY_", { key: u[u.length - 1] }, c.level || "error"));
		}
	}), s;
}
function p(e, t = {}, n = "", { skip: r = () => !1 } = {}) {
	if (!t || typeof t != "object" || r(e)) return [];
	let i = d(e, {
		...t,
		required: void 0,
		keys: t.properties ? Object.keys(t.properties) : void 0,
		additionalKeys: t.additionalProperties !== !1 && void 0
	}, n);
	return s(e) && ((t.required || []).filter((t) => !(t in e)).forEach((e) => {
		i.push(l(n, "_A_JSON_EDITOR_ERROR_REQUIRED_KEY_", { key: e }));
	}), Object.entries(t.properties || {}).forEach(([t, a]) => {
		t in e && i.push(...p(e[t], a, `${n}/${t.replace(/~/g, "~0").replace(/\//g, "~1")}`, { skip: r }));
	})), a(e) && t.items && e.forEach((e, a) => i.push(...p(e, t.items, `${n}/${a}`, { skip: r }))), i;
}
function m(e, t) {
	let n = e;
	for (let e of t) {
		if (!n) return;
		n = n.properties?.[e] || n.items;
	}
	return n;
}
function h({ rules: n = {}, schema: r, tokens: i }) {
	let a = Object.entries(n || {}).find(([n, r]) => Array.isArray(r.enum) && e(i, t(n)));
	if (a) return a[1].enum;
	let o = m(r, i)?.enum;
	return Array.isArray(o) ? o : null;
}
function g({ rules: n = {}, schema: r, tokens: i }) {
	let a = [];
	Object.entries(n).forEach(([n, r]) => {
		r.type && e(i, t(n)) && a.push(...[].concat(r.type));
	});
	let o = m(r, i)?.type;
	return o && a.push(...[].concat(o)), a.map((e) => e === "integer" ? "number" : e);
}
//#endregion
export { h as getEnumValues, g as getExpectedTypes, m as getSchemaAt, f as validateRules, p as validateSchema };
