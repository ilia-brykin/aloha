import { sanitizeLocal as e } from "../utils/utils.js";
import { isNil as t } from "lodash-es";
//#region src/directives/ASafeHtml.js
var n = {
	beforeMount(n, r) {
		n.innerHTML = t(r.value) || r.value === "" ? "" : e(r.value);
	},
	updated(n, r) {
		n.innerHTML = t(r.value) || r.value === "" ? "" : e(r.value);
	}
};
//#endregion
export { n as default };
