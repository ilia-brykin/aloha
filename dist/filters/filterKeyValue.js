import { reduce as e } from "lodash-es";
// src/filters/filterKeyValue.js
function t(t) {
	return t ? e(t, (e, t, n) => `${e}${e ? ", " : ""}${n}: ${t}`, "") : "";
}
export { t as default };
