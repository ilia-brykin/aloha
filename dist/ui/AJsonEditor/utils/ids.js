//#region src/ui/AJsonEditor/utils/ids.js
function e(e) {
	return `${e}`.replace(/[^\w-]/g, (e) => `_${e.charCodeAt(0).toString(16)}`) || "root";
}
function t(t, n) {
	return `${t}_row${e(n)}`;
}
//#endregion
export { e as getPointerIdPart, t as getRowId };
