import { isNil as e, toString as t } from "lodash-es";
//#region src/filters/filterStripHtml.js
function n(n) {
	if (e(n)) return "";
	let r = new DOMParser().parseFromString(t(n), "text/html");
	return r.querySelectorAll("script, style").forEach((e) => e.remove()), r.body.textContent || "";
}
//#endregion
export { n as default };
