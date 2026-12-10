import { isNil as e, toString as t } from "lodash-es";
// src/filters/filterStripHtml.js
function n(n) {
	if (e(n)) return "";
	let r = new DOMParser().parseFromString(t(n), "text/html");
	return r.querySelectorAll("script, style").forEach((e) => e.remove()), r.body.textContent || "";
}
export { n as default };
