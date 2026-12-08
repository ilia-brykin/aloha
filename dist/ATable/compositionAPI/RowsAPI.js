import { computed as e, ref as t, toRef as n, watch as r } from "vue";
import { isEqual as i, isFunction as a, map as o } from "lodash-es";
//#region src/ATable/compositionAPI/RowsAPI.js
function s(s, { currentMultipleActions: c = t(void 0), dataSorted: l = e(() => []), isMultipleActionsActive: u = t(void 0), limit: d = t(0), offset: f = t(0), onDataChange: p = () => {}, setEmptySelectedRowsIndexes: m = () => {}, usePaginationLocal: h = e(() => !1) }) {
	let g = n(s, "clearSelectedRowsOnDataChange"), _ = n(s, "pagination"), v = n(s, "rowsCountRenderPerTick"), y = t([]), b = t([]), x = !0, S = 0, C, w = e(() => u.value && a(c.value?.isRowHiddenCallback) ? l.value.filter((e, t) => !c.value.isRowHiddenCallback({
		row: e,
		rowIndex: t
	})) : l.value), T = e(() => {
		if (d.value && !_.value.isOutside && h.value) {
			let e = f.value, t = e + d.value;
			return w.value.slice(e, t);
		}
		return w.value;
	}), E = e(() => T.value), D = e(() => E.value.length), O = e(() => !!D.value), k = () => {
		let e = S * v.value, t = e + v.value;
		o(T.value.slice(e, t), (e) => b.value.push(e)), S++;
	}, A = () => {
		C = setInterval(() => {
			S * v.value >= T.value.length ? clearInterval(C) : k();
		});
	}, j = () => {
		clearInterval(C);
	};
	return r(T, (e) => {
		if (i(e, y.value)) return;
		let t = y.value;
		y.value = [...e], x || (g.value && m(), p({
			oldRows: t,
			newRows: e
		})), x = !1, b.value = [], S = 0, j(), v.value > 0 ? (k(), A()) : b.value = T.value;
	}, {
		immediate: !0,
		deep: !0
	}), {
		addRow: ({ row: e }) => {
			b.value.unshift(e);
		},
		dataFiltered: w,
		deleteRow: ({ index: e }) => {
			b.value.splice(e, 1);
		},
		hasRows: O,
		rowsLocal: b,
		rowsLocalAll: E,
		rowsLocalLength: D,
		stopRenderRows: j,
		updateRow: ({ row: e, rowIndex: t }) => {
			t > b.value.length - 1 || (b.value[t] = e);
		}
	};
}
//#endregion
export { s as default };
