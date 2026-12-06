import { isUnsafeNumber as e } from "./format.js";
import { isArray as t, isPlainObject as n } from "lodash-es";
//#region src/ui/AJsonEditor/utils/types.js
function r(e) {
	return e === null ? "null" : t(e) ? "array" : n(e) ? "object" : typeof e == "bigint" ? "number" : typeof e;
}
function i(e) {
	let t = {
		array: () => [],
		boolean: () => !1,
		null: () => null,
		number: () => 0,
		object: () => ({}),
		string: () => ""
	};
	return (t[e] || t.string)();
}
function a(e, i) {
	let a = r(e);
	if (a === i) return e;
	switch (i) {
		case "string": return t(e) || n(e) ? JSON.stringify(e) : `${e ?? ""}`;
		case "number": {
			let t = Number(e);
			return Number.isFinite(t) && e !== "" && e !== null ? t : 0;
		}
		case "boolean": return a === "string" ? e.trim().toLowerCase() === "true" : !!e && !(t(e) && !e.length);
		case "null": return null;
		case "array": return a === "object" ? Object.values(e) : a === "null" ? [] : [e];
		case "object": return a === "array" ? Object.fromEntries(e.map((e, t) => [`${t}`, e])) : a === "null" ? {} : { value: e };
		default: return e;
	}
}
function o(t, n, { bigNumbers: r } = {}) {
	if (n === "number") {
		let n = `${t}`.trim().replace(",", "."), i = Number(n);
		return n === "" || !Number.isFinite(i) ? { error: "_A_JSON_EDITOR_ERROR_NUMBER_" } : r && e(n) ? r === "bigint" && /^-?\d+$/.test(n) ? { value: BigInt(n) } : r === "string" ? { value: n } : { error: "_A_JSON_EDITOR_ERROR_NUMBER_PRECISION_" } : { value: i };
	}
	return n === "boolean" ? { value: t === !0 || t === "true" } : n === "null" ? { value: null } : { value: `${t}` };
}
//#endregion
export { a as convertType, i as getDefaultValue, r as getJsonType, o as parseInputValue };
