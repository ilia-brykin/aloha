import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFiltersMain/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idFilterTop: e(() => `${r.value}_filter_main`) };
}
//#endregion
export { n as default };
