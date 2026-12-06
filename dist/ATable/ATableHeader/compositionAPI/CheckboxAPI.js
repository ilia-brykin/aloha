import { computed as e, toRef as t } from "vue";
//#region src/ATable/ATableHeader/compositionAPI/CheckboxAPI.js
function n(n, { emit: r }) {
	let i = t(n, "areAllRowsSelected"), a = t(n, "areAllVisibleRowsSelected"), o = t(n, "areSomeRowsSelected"), s = t(n, "rowsLocalLength"), c = e(() => !!(s.value === 0 || i.value)), l = e(() => o.value && !(a.value || i.value)), u = e(() => a.value || i.value);
	return {
		isCheckboxDisabled: c,
		isCheckboxIndeterminate: l,
		labelCheckbox: e(() => l.value || u.value ? "_A_TABLE_DESELECT_ALL_VISIBLE_POSSIBLE_ROWS_" : "_A_TABLE_SELECT_ALL_VISIBLE_POSSIBLE_ROWS_"),
		modelValueCheckboxLocal: u,
		toggleCheckbox: () => {
			c.value || r("setSelectedRowsIndexes", { isAll: !0 });
		}
	};
}
//#endregion
export { n as default };
