import { isArray as e, isNil as t } from "lodash-es";
// src/AFilters/AFilterCenter/utils/utils.js
function n({ filter: n, currentModel: r }) {
	return !(!n || n.hideFilterCenter || t(r) || r === "" || e(r) && !r.length);
}
export { n as hasFilterCenter };
