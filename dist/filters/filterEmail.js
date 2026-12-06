import { isNil as e, isString as t } from "lodash-es";
//#region src/filters/filterEmail.js
function n(n, { linkClass: r } = {}) {
	if (e(n) || n === "" || !t(n) || !/^\S+@\S+\.\S+$/.test(n)) return "";
	let i = "";
	return r && (i = ` class="${r}"`), `<a href="mailto:${n}"${i}>${n}</a>`;
}
//#endregion
export { n as default };
