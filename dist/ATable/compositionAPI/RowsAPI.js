import { computed as e, ref as t, toRef as n, watch as r } from "vue";
import { isEqual as i, isFunction as a, map as o } from "lodash-es";
//#region src/ATable/compositionAPI/RowsAPI.js
function s(s, { currentMultipleActions: c = t(void 0), dataSorted: l = e(() => []), isMultipleActionsActive: u = t(void 0), limit: d = t(0), offset: f = t(0), setEmptySelectedRowsIndexes: p = () => {}, usePaginationLocal: m = e(() => !1) }) {
	let h = n(s, "clearSelectedRowsOnDataChange"), g = n(s, "pagination"), _ = n(s, "rowsCountRenderPerTick"), v = t([]), y = t([]), b = !0, x = 0, S, C = e(() => u.value && a(c.value?.isRowHiddenCallback) ? l.value.filter((e, t) => !c.value.isRowHiddenCallback({
		row: e,
		rowIndex: t
	})) : l.value), w = e(() => {
		if (d.value && !g.value.isOutside && m.value) {
			let e = f.value, t = e + d.value;
			return C.value.slice(e, t);
		}
		return C.value;
	}), T = e(() => w.value), E = e(() => T.value.length), D = e(() => !!E.value), O = () => {
		let e = x * _.value, t = e + _.value;
		o(w.value.slice(e, t), (e) => y.value.push(e)), x++;
	}, k = () => {
		S = setInterval(() => {
			x * _.value >= w.value.length ? clearInterval(S) : O();
		});
	}, A = () => {
		clearInterval(S);
	};
	return r(w, (e) => {
		i(e, v.value) || (v.value = [...e], !b && h.value && p(), b = !1, y.value = [], x = 0, A(), _.value > 0 ? (O(), k()) : y.value = w.value);
	}, {
		immediate: !0,
		deep: !0
	}), {
		addRow: ({ row: e }) => {
			y.value.unshift(e);
		},
		dataFiltered: C,
		deleteRow: ({ index: e }) => {
			y.value.splice(e, 1);
		},
		hasRows: D,
		rowsLocal: y,
		rowsLocalAll: T,
		rowsLocalLength: E,
		stopRenderRows: A,
		updateRow: ({ row: e, rowIndex: t }) => {
			t > y.value.length - 1 || (y.value[t] = e);
		}
	};
}
//#endregion
export { s as default };
