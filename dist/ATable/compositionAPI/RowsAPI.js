import { computed as e, ref as t, toRef as n, watch as r } from "vue";
import { isEqual as i, isFunction as a, map as o } from "lodash-es";
//#region src/ATable/compositionAPI/RowsAPI.js
function s(s, { currentMultipleActions: c = t(void 0), dataSorted: l = e(() => []), isMultipleActionsActive: u = t(void 0), limit: d = t(0), offset: f = t(0), onDataChange: p = () => {}, setEmptySelectedRowsIndexes: m = () => {}, usePaginationLocal: h = e(() => !1) }) {
	let g = n(s, "clearSelectedRowsOnDataChange"), _ = n(s, "isVirtual"), v = n(s, "pagination"), y = n(s, "rowsCountRenderPerTick"), b = t([]), x = t([]), S = !0, C = 0, w, T = e(() => u.value && a(c.value?.isRowHiddenCallback) ? l.value.filter((e, t) => !c.value.isRowHiddenCallback({
		row: e,
		rowIndex: t
	})) : l.value), E = e(() => {
		if (d.value && !v.value.isOutside && h.value) {
			let e = f.value, t = e + d.value;
			return T.value.slice(e, t);
		}
		return T.value;
	}), D = e(() => E.value), O = e(() => D.value.length), k = e(() => !!O.value), A = () => {
		let e = C * y.value, t = e + y.value;
		o(E.value.slice(e, t), (e) => x.value.push(e)), C++;
	}, j = () => {
		w = setInterval(() => {
			C * y.value >= E.value.length ? clearInterval(w) : A();
		});
	}, M = () => {
		clearInterval(w);
	};
	return r(E, (e) => {
		if (_.value) {
			if (e === b.value) return;
			let t = b.value;
			b.value = e, S || (g.value && m(), p({
				oldRows: t,
				newRows: e
			})), S = !1, M(), x.value = e;
			return;
		}
		if (i(e, b.value)) return;
		let t = b.value;
		b.value = [...e], S || (g.value && m(), p({
			oldRows: t,
			newRows: e
		})), S = !1, x.value = [], C = 0, M(), y.value > 0 ? (A(), j()) : x.value = E.value;
	}, {
		immediate: !0,
		deep: !_.value
	}), {
		addRow: ({ row: e }) => {
			x.value.unshift(e);
		},
		dataFiltered: T,
		deleteRow: ({ index: e }) => {
			x.value.splice(e, 1);
		},
		hasRows: k,
		rowsLocal: x,
		rowsLocalAll: D,
		rowsLocalLength: O,
		stopRenderRows: M,
		updateRow: ({ row: e, rowIndex: t }) => {
			t > x.value.length - 1 || (x.value[t] = e);
		}
	};
}
//#endregion
export { s as default };
