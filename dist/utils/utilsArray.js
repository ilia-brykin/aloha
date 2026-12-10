// src/utils/utilsArray.js
function e(e, t = void 0) {
	return e && e.length ? e[0] : t;
}
function t(e, t = void 0) {
	return e && e.length ? e[e.length - 1] : t;
}
export { e as aFirst, t as aLast };
