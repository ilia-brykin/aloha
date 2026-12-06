import e from "../../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
import { isFunction as r } from "lodash-es";
//#region src/ATable/ATablePreviewRight/compositionAPI/RowAPI.js
function i(i) {
	let a = n(i, "countAllRows"), o = n(i, "disabledPreviewRowCallback"), s = n(i, "offsetPagination"), c = n(i, "rowIndex"), l = n(i, "rows"), u = n(i, "usePagination"), { filterCurrency: d } = e(), f = t(() => u.value ? (s.value || 0) + c.value + 1 : c.value + 1), p = t(() => l.value[c.value]), m = t(() => {
		let e = null;
		if (!r(o.value)) e = c.value === l.value.length - 1 ? null : c.value++;
		else for (let t = c.value + 1; t < l.value.length; t++) {
			let n = l.value[t];
			if (!o.value({
				row: n,
				rowIndex: t
			})) {
				e = t;
				break;
			}
		}
		return e;
	}), h = t(() => {
		let e = null;
		if (!r(o.value)) e = c.value === 0 ? null : c.value--;
		else for (let t = c.value - 1; t >= 0; t--) {
			let n = l.value[t];
			if (!o.value({
				row: n,
				rowIndex: t
			})) {
				e = t;
				break;
			}
		}
		return e;
	});
	return {
		countAllRowsFormatted: t(() => d(a.value, {
			suffix: "",
			digits: 0
		})),
		currentRow: p,
		nextAvailableRowIndex: m,
		previousAvailableRowIndex: h,
		rowNumber: f,
		rowNumberFormatted: t(() => d(f.value, {
			suffix: "",
			digits: 0
		}))
	};
}
//#endregion
export { i as default };
