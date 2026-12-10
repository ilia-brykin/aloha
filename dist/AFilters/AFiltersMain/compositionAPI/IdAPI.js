import { computed as e, toRef as t } from "vue";
// src/AFilters/AFiltersMain/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idFilterTop: e(() => `${r.value}_filter_main`) };
}
export { n as default };
