import { getTranslatedText as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { isNil as t } from "lodash-es";
// src/filters/filterBoolean.js
function n(n, { trueValue: r = "_YES_", falseValue: i = "_NO_", useNil: a = !0 } = {}) {
	return a && t(n) ? "" : e(n ? { placeholder: r } : { placeholder: i });
}
export { n as default };
