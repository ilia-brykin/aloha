import { isNil as e } from "lodash-es";
// src/filters/filterDefaultForEmpty.js
function t(t, { emptyValue: n = "-" } = {}) {
	return e(t) || t === "" ? n : t;
}
export { t as default };
