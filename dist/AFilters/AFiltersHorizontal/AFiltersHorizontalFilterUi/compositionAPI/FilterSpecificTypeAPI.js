import { typesMapDatepickerRange as e } from "../../../../ui/ADatepickerRange/utils/Types.js";
import { typesMapInputNumberRange as t } from "../../../../ui/AInputNumberRange/utils/Types.js";
import { computed as n, toRef as r } from "vue";
import { isUndefined as i } from "lodash-es";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/FilterSpecificTypeAPI.js
function a(a) {
	let o = r(a, "filter");
	return { filterSpecificAttributes: n(() => {
		let n = {}, r = t[o.value.type], a = e[o.value.type];
		return r && i(o.value.inputWidth) && (n.inputWidth = "auto"), a && (n.inputWidth = "inherit", n.inputAttributes = { style: "min-width: 181px" }), n;
	}) };
}
//#endregion
export { a as default };
