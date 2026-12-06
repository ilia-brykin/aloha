import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idFilterTop: e(() => `${r.value}_filter_top`) };
}
//#endregion
export { n as default };
