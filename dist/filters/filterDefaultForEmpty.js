import { isNil as e } from "lodash-es";
//#region src/filters/filterDefaultForEmpty.js
function t(t, { emptyValue: n = "-" } = {}) {
	return e(t) || t === "" ? n : t;
}
//#endregion
export { t as default };
