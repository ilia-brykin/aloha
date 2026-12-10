import { computed as e, toRef as t } from "vue";
// src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idPrefix: e(() => `${r.value}_`) };
}
export { n as default };
