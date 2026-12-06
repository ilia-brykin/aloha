import { isNil as e } from "lodash-es";
//#region src/filters/filterJson.js
function t(t, { replacer: n, space: r = 2, isHtml: i = !1, jsonClass: a = "a_code_content", tag: o = "pre" } = {}) {
	if (e(t)) return "";
	try {
		let e = JSON.stringify(t, n, r);
		return i ? `<${o}${a ? ` class="${a}"` : ""}>${e}</${o}>` : e;
	} catch {
		return "";
	}
}
//#endregion
export { t as default };
