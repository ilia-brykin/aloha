import { isNil as e, isString as t } from "lodash-es";
// src/filters/filterEmail.js
function n(n, { linkClass: r } = {}) {
	if (e(n) || n === "" || !t(n) || !/^\S+@\S+\.\S+$/.test(n)) return "";
	let i = "";
	return r && (i = ` class="${r}"`), `<a href="mailto:${n}"${i}>${n}</a>`;
}
export { n as default };
