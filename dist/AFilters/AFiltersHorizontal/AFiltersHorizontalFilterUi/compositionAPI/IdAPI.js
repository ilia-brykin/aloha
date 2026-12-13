import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idPrefix: e(() => `${r.value}_`) };
}
//#endregion
export { n as default };
