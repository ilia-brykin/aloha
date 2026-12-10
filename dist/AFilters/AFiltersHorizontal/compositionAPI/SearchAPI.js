import { toRef as e } from "vue";
// src/AFilters/AFiltersHorizontal/compositionAPI/SearchAPI.js
function t(t, { emit: n }, { closeDropdown: r = () => {} }) {
	let i = e(t, "disabled");
	return { onSearch: () => {
		i.value || (r(), n("startSearch"));
	} };
}
export { t as default };
