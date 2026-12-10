import { getJsonType as e } from "./types.js";
import { matchesPattern as t, parsePointer as n, toPointer as r, walk as i } from "./jsonPointer.js";
import { isArray as a, isEqual as o, isPlainObject as s, uniqWith as c } from "lodash-es";
// src/ui/AJsonEditor/utils/validate.js
function l(e, t, n, r = "error") {
	return {
		pointer: e,
		level: r,
		message: t,
		extra: n
	};
}
function u(t, n) {
	return n === "integer" ? Number.isInteger(t) : e(t) === n;
}
function d(e, t, i) {
	let d = [], f = t.level || "error", p = (e, n) => d.push(l(i, t.message || e, n, f));
	if (e === void 0) return d;
	let m = t.type ? [].concat(t.type) : [];
	if (m.length && !m.some((t) => u(e, t))) return p("_A_JSON_EDITOR_ERROR_TYPE_", { type: m.join(" / ") }), d;
	if (t.integer && !Number.isInteger(e) && p("_A_JSON_EDITOR_ERROR_INTEGER_"), t.enum && !t.enum.some((t) => o(t, e)) && p("_A_JSON_EDITOR_ERROR_ENUM_", { values: t.enum.map((e) => JSON.stringify(e)).join(", ") }), typeof e == "number") {
		let n = t.min ?? t.minimum, r = t.max ?? t.maximum;
		n !== void 0 && e < n && p("_A_JSON_EDITOR_ERROR_MIN_", { min: n }), r !== void 0 && e > r && p("_A_JSON_EDITOR_ERROR_MAX_", { max: r });
	}
	return typeof e == "string" && (t.minLength !== void 0 && e.length < t.minLength && p("_A_JSON_EDITOR_ERROR_MIN_LENGTH_", { min: t.minLength }), t.maxLength !== void 0 && e.length > t.maxLength && p("_A_JSON_EDITOR_ERROR_MAX_LENGTH_", { max: t.maxLength }), t.pattern && !new RegExp(t.pattern).test(e) && p("_A_JSON_EDITOR_ERROR_PATTERN_")), a(e) && (t.minItems !== void 0 && e.length < t.minItems && p("_A_JSON_EDITOR_ERROR_MIN_ITEMS_", { min: t.minItems }), t.maxItems !== void 0 && e.length > t.maxItems && p("_A_JSON_EDITOR_ERROR_MAX_ITEMS_", { max: t.maxItems }), t.uniqueItems && c(e, o).length !== e.length && p("_A_JSON_EDITOR_ERROR_UNIQUE_")), s(e) && ((a(t.required) ? t.required : []).filter((t) => !(t in e)).forEach((e) => {
		d.push(l(i, "_A_JSON_EDITOR_ERROR_REQUIRED_KEY_", { key: e }, f));
	}), t.additionalKeys === !1 && a(t.keys) && Object.keys(e).filter((e) => !t.keys.includes(e)).forEach((e) => {
		d.push(l(r([...n(i), e]), "_A_JSON_EDITOR_ERROR_KEY_NOT_ALLOWED_", { key: e }, f));
	})), d;
}
function f(e, a = {}, { skip: o = () => !1 } = {}) {
	let s = [];
	return Object.entries(a).forEach(([a, c]) => {
		let u = n(a), f = !1;
		if (i(e, (e, n) => {
			t(n, u) && (f = !0, o(e) || s.push(...d(e, c, r(n))));
		}), c.required === !0 && !f && !u.includes("*")) {
			let e = r(u.slice(0, -1));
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
function h({ rules: e = {}, schema: r, tokens: i }) {
	let a = Object.entries(e || {}).find(([e, r]) => Array.isArray(r.enum) && t(i, n(e)));
	if (a) return a[1].enum;
	let o = m(r, i)?.enum;
	return Array.isArray(o) ? o : null;
}
function g({ rules: e = {}, schema: r, tokens: i }) {
	let a = [];
	Object.entries(e).forEach(([e, r]) => {
		r.type && t(i, n(e)) && a.push(...[].concat(r.type));
	});
	let o = m(r, i)?.type;
	return o && a.push(...[].concat(o)), a.map((e) => e === "integer" ? "number" : e);
}
export { h as getEnumValues, g as getExpectedTypes, m as getSchemaAt, f as validateRules, p as validateSchema };
