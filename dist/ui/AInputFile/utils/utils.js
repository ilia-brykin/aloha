import { isNil as e, toLower as t, trim as n } from "lodash-es";
//#region src/ui/AInputFile/utils/utils.js
function r({ file: e, accept: r }) {
	let i = (r || "").split(",").map((e) => t(n(e))).filter(Boolean);
	if (!i.length) return !0;
	let a = t(e.name || ""), o = t(e.type || "");
	return i.some((e) => e.startsWith(".") ? a.endsWith(e) : e.endsWith("/*") ? !!o && o.startsWith(e.slice(0, -1)) : o === e);
}
function i(t) {
	return !e(t) && /^image\//.test(t.type || "");
}
function a(e) {
	return {
		id: "",
		size: e.size,
		name: e.webkitRelativePath || e.relativePath || e.name,
		type: e.type,
		file: e
	};
}
//#endregion
export { a as getModelFromFile, r as isFileAccepted, i as isImageFile };
