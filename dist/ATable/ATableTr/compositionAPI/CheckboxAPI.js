import { computed as e, inject as t, toRef as n } from "vue";
import { get as r, isFunction as i } from "lodash-es";
//#region src/ATable/ATableTr/compositionAPI/CheckboxAPI.js
function a(a, { emit: o }) {
	let s = n(a, "areAllRowsSelected"), c = n(a, "isFooter"), l = n(a, "level"), u = n(a, "row"), d = n(a, "rowIndex"), f = n(a, "selectedRowsIndexes"), p = t("currentMultipleActions"), m = t("isMultipleActionsActive"), h = e(() => l.value === 1), g = e(() => h.value && !c.value), _ = e(() => h.value ? !!f.value[d.value] || s.value : !1), v = e(() => {
		if (m.value) {
			if (i(r(p.value, "isHiddenCallback"))) return p.value.isHiddenCallback({
				row: u.value,
				rowIndex: d.value
			});
			if (s.value) return !0;
		}
		return !1;
	});
	return {
		isCheckboxDisabled: v,
		isCheckboxVisible: g,
		isRowSelected: _,
		labelCheckbox: e(() => _.value ? "_A_TABLE_DESELECT_THIS_ROW_" : "_A_TABLE_SELECT_THIS_ROW_"),
		toggleCheckbox: () => {
			v.value || o("setSelectedRowsIndexes", { rowIndex: d.value });
		}
	};
}
//#endregion
export { a as default };
