import { computed as e, toRef as t } from "vue";
// src/AFilters/AFiltersHorizontal/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idFilterTop: e(() => `${r.value}_filter_top`) };
}
export { n as default };
