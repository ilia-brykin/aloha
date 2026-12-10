import { typesContainer as e } from "../../../../ui/const/AUiTypes.js";
import { computed as t, toRef as n } from "vue";
// src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/ContainerAPI.js
function r(r) {
	let i = n(r, "filter");
	return { isContainer: t(() => !!e.value[i.value.type]) };
}
export { r as default };
