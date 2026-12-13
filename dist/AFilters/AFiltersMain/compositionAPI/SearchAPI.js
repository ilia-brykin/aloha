import { toRef as e } from "vue";
//#region src/AFilters/AFiltersMain/compositionAPI/SearchAPI.js
function t(t, { emit: n }) {
	let r = e(t, "disabled");
	return { onSearch: () => {
		r.value || n("startSearch");
	} };
}
//#endregion
export { t as default };
