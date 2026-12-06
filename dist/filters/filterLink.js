import { isNil as e, isString as t } from "lodash-es";
//#region src/filters/filterLink.js
function n(n, { linkText: r = "", protocol: i = "https://", target: a = "", linkClass: o = "" } = {}) {
	if (e(n) || !t(n)) return "";
	let s = i;
	(n.startsWith("https://") || n.startsWith("http://")) && (s = "");
	let c = a ? ` target="${a}"` : "", l = o ? ` class="${o}"` : "";
	return `<a href="${s}${n}"${c}${l}>${r || n}</a>`;
}
//#endregion
export { n as default };
