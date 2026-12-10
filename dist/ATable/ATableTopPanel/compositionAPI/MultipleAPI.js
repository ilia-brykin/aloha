import { getMultiplePanelId as e } from "../../utils/utils.js";
import t from "../../../compositionAPI/AFiltersAPI.js";
import { computed as n, inject as r, toRef as i } from "vue";
// src/ATable/ATableTopPanel/compositionAPI/MultipleAPI.js
function a(a, { emit: o }) {
	let s = i(a, "areAllRowsSelected"), c = i(a, "areSomeRowsSelected"), l = i(a, "countAllRowsSelectable"), u = i(a, "isLoadingMultipleActions"), d = i(a, "selectedRows"), f = r("tableId"), { filterFloat: p } = t(), m = n(() => e({ tableId: f.value })), h = n(() => s.value ? l.value : d.value.length), g = n(() => ({
		countSelectedRows: h.value,
		countSelectedRowsFiltered: p(h.value, { digits: 0 }),
		countAllRows: l.value,
		countAllRowsFiltered: p(l.value, { digits: 0 })
	})), _ = n(() => s.value ? "_A_TABLE_DESELECT_ALL_ROWS_{{countAllRows}}_{{countAllRowsFiltered}}_" : "_A_TABLE_SELECT_ALL_ROWS_{{countAllRows}}_{{countAllRowsFiltered}}_"), v = n(() => !!(u.value || l.value === 0));
	return {
		isBtnMultipleActionDisabled: n(() => !c.value && !s.value),
		isBtnSelectAllRowsDisabled: v,
		multiplePanelId: m,
		textMultipleBtnAllRowsTranslate: _,
		textMultipleSelectedTranslateExtra: g,
		toggleBtnAllRows: () => {
			v.value || o("toggleBtnAllRows");
		}
	};
}
export { a as default };
