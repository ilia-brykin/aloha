import { computed as e, inject as t, toRef as n } from "vue";
import { filter as r, keyBy as i } from "lodash-es";
//#region src/ATable/ATableSortingAdditional/compositionAPI/ColumnsAPI.js
function a(a) {
	let o = n(a, "additionalSortingColumns"), s = t("columnsOrdered", []), c = e(() => [...r(s.value, (e) => e.sortId), ...o.value]);
	return {
		columnsAll: c,
		columnsAllKeyBySortId: e(() => i(c.value, "sortId")),
		countColumnsAll: e(() => c.value.length)
	};
}
//#endregion
export { a as default };
