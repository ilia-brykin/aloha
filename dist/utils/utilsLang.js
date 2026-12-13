//#region src/utils/utilsLang.js
function e(e) {
	return _(e) ? Object.prototype.toString.call(e) === "[object Arguments]" || Object.prototype.hasOwnProperty.call(e, "callee") && !Object.prototype.propertyIsEnumerable.call(e, "callee") : !1;
}
function t(e) {
	return Array.isArray(e);
}
function n(e) {
	return e instanceof ArrayBuffer;
}
function r(e) {
	return typeof e == "boolean";
}
function i(e) {
	return typeof Buffer < "u" && Buffer.isBuffer(e);
}
function a(e) {
	return e instanceof Date;
}
function o(e) {
	return typeof e == "object" && !!e && e.nodeType === 1 && typeof e.nodeName == "string";
}
function s(e) {
	return e instanceof Error;
}
function c(e) {
	return Number.isFinite(e);
}
function l(e) {
	return typeof e == "function";
}
function u(e) {
	return Number.isInteger(e);
}
function d(e) {
	return e instanceof Map;
}
function f(e) {
	return Number.isNaN(e);
}
function p(e) {
	return w(e) || m(e);
}
function m(e) {
	return e === null;
}
function h(e) {
	return typeof e == "number";
}
function g(e) {
	let t = typeof e;
	return e !== null && (t === "object" || t === "function");
}
function _(e) {
	return typeof e == "object" && !!e;
}
function v(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function y(e) {
	return g(e) && typeof e.then == "function" && typeof e.catch == "function";
}
function b(e) {
	return e instanceof RegExp;
}
function x(e) {
	return e instanceof Set;
}
function S(e) {
	return typeof e == "string";
}
function C(e) {
	return typeof e == "symbol" || e instanceof Symbol;
}
function w(e) {
	return e === void 0;
}
function T(e) {
	return e instanceof WeakMap;
}
function E(e) {
	return e instanceof WeakSet;
}
//#endregion
export { e as isArguments, t as isArray, n as isArrayBuffer, r as isBoolean, i as isBuffer, a as isDate, o as isElement, s as isError, c as isFinite, l as isFunction, u as isInteger, d as isMap, f as isNaN, p as isNil, m as isNull, h as isNumber, g as isObject, _ as isObjectLike, v as isPlainObject, y as isPromise, b as isRegExp, x as isSet, S as isString, C as isSymbol, w as isUndefined, T as isWeakMap, E as isWeakSet };
