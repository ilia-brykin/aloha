import { aOrderBy as e } from "../../utils/utils.js";
import { AKeyLabel as t } from "../../const/AKeys.js";
import { computed as n, toRef as r } from "vue";
//#region src/ui/compositionApi/UiDataSortAPI.js
function i(i, { data: a = n(() => []) }) {
	let o = r(i, "sortOrder");
	return { dataSort: n(() => o.value ? e(a.value, [t], [o.value]) : a.value) };
}
//#endregion
export { i as default };
