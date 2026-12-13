import e from "../../../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ACheckbox/ACheckboxLegend/compositionAPI/LabelSearchAPI.js
function r(r) {
	let i = n(r, "label"), a = n(r, "modelSearch"), o = n(r, "showSearchHighlight"), { filterSearchHighlight: s } = e();
	return { labelSearchHighlight: t(() => o.value ? s(i.value, { searchModel: a.value }) : i.value) };
}
//#endregion
export { r as default };
