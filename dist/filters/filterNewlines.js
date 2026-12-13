import { isNil as e, toString as t } from "lodash-es";
//#region src/filters/filterNewlines.js
var n = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function r(r) {
	return e(r) ? "" : t(r).replace(/[&<>"']/g, (e) => n[e]).replace(/\r\n|\r|\n/g, "<br>");
}
//#endregion
export { r as default };
