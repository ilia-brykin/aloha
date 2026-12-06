import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
//#region src/ATable/ATablePreviewRight/compositionAPI/ArrowsAPI.js
function r(r, { emit: i }, { nextAvailableRowIndex: a, previousAvailableRowIndex: o, rowNumber: s = e(() => 0) }) {
	let c = t(r, "countAllRows"), l = t(r, "limitPagination"), u = t(r, "offsetPagination"), d = t(r, "rowIndex"), f = t(r, "usePagination"), p = e(() => s.value <= 1 || n(o.value)), m = e(() => s.value >= c.value || n(a.value));
	return {
		disabledBtnArrowLeft: p,
		disabledBtnArrowRight: m,
		toNextRow: () => {
			m.value || (f.value && (d.value + 1) % l.value === 0 ? (i("update:offset", {
				offset: u.value + l.value,
				reload: !1
			}), i("togglePreview", { rowIndex: 0 })) : i("togglePreview", { rowIndex: a.value }));
		},
		toPreviousRow: () => {
			p.value || (f.value && (d.value + 1) % l.value === 1 ? (i("update:offset", {
				offset: u.value - l.value,
				reload: !1
			}), i("togglePreview", { rowIndex: l.value - 1 })) : i("togglePreview", { rowIndex: o.value }));
		}
	};
}
//#endregion
export { r as default };
