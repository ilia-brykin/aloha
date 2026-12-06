import { reduce as e } from "lodash-es";
//#region src/filters/filterKeyValue.js
function t(t) {
	return t ? e(t, (e, t, n) => `${e}${e ? ", " : ""}${n}: ${t}`, "") : "";
}
//#endregion
export { t as default };
