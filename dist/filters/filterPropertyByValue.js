//#region src/filters/filterPropertyByValue.js
function e(e, { mapping: t = {}, defaultValue: n = "" } = {}) {
	return `${e}` in t ? t[e] : n;
}
//#endregion
export { e as default };
