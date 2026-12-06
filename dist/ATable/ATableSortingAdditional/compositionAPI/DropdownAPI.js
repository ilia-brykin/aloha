import { computed as e, ref as t } from "vue";
//#region src/ATable/ATableSortingAdditional/compositionAPI/DropdownAPI.js
function n(n, { columnsAll: r = e(() => []) }) {
	let i = t(void 0), a = t(!1);
	return {
		closeDropdown: () => {
			i.value?.onClose({ trigger: "click" });
		},
		dropdownRef: i,
		isDropdownVisible: e(() => r.value.length > 0),
		wasOpenDropdown: a
	};
}
//#endregion
export { n as default };
