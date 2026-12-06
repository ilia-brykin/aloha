import { computed as e, inject as t, toRef as n } from "vue";
import { get as r, isFunction as i } from "lodash-es";
//#region src/ATable/ATableTr/compositionAPI/CheckboxAPI.js
function a(a, { emit: o }) {
	let s = n(a, "areAllRowsSelected"), c = n(a, "row"), l = n(a, "rowIndex"), u = n(a, "selectedRowsIndexes"), d = t("currentMultipleActions"), f = t("isMultipleActionsActive"), p = e(() => !!u.value[l.value] || s.value), m = e(() => {
		if (f.value) {
			if (i(r(d.value, "isHiddenCallback"))) return d.value.isHiddenCallback({
				row: c.value,
				rowIndex: l.value
			});
			if (s.value) return !0;
		}
		return !1;
	});
	return {
		isCheckboxDisabled: m,
		isRowSelected: p,
		labelCheckbox: e(() => p.value ? "_A_TABLE_DESELECT_THIS_ROW_" : "_A_TABLE_SELECT_THIS_ROW_"),
		toggleCheckbox: () => {
			m.value || o("setSelectedRowsIndexes", { rowIndex: l.value });
		}
	};
}
//#endregion
export { a as default };
