import { computed as e, ref as t, toRef as n } from "vue";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/DropdownAPI.js
function r(r) {
	let i = n(r, "filtersGroup"), a = t(void 0);
	return {
		closeDropdown: () => {
			a.value?.onClose({ trigger: "click" });
		},
		dropdownRef: a,
		isDropdownVisible: e(() => !!(i.value.alwaysVisible.length || i.value.filters.length)),
		openDropdown: (e) => {
			a.value?.onOpen({
				trigger: "click",
				selectorToFocus: e
			});
		}
	};
}
//#endregion
export { r as default };
