import { isNil as e, toString as t } from "lodash-es";
// src/filters/filterTitleCase.js
function n(n) {
	return e(n) ? "" : t(n).replace(/(^|[\s-])(\p{L})/gu, (e, t, n) => `${t}${n.toLocaleUpperCase()}`);
}
export { n as default };
