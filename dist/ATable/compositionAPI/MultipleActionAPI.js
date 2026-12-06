import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import { getMultiplePanelId as t } from "../utils/utils.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { filter as a, get as o, isFunction as s, size as c, times as l } from "lodash-es";
//#region src/ATable/compositionAPI/MultipleActionAPI.js
function u(u, { emit: d }, { checkVisibleColumns: f = () => {}, currentMultipleActions: p = r(void 0), isMultipleActionsActive: m = r(void 0), rowsLocalAll: h = n(() => []), rowsLocalLength: g = n(() => 0) }) {
	let _ = i(u, "id"), v = i(u, "multipleActions"), y = r({}), b = r(!1), x = n(() => v.value.length > 0), S = n(() => s(o(p.value, "isHiddenCallback"))), C = n(() => a(h.value, (e, t) => y.value[t])), w = () => {
		y.value = {};
	}, T = () => {
		m.value = !1, p.value = void 0, b.value = !1, w();
	}, E = () => {
		if (window.isScrollDisabled) return;
		let n = t({ tableId: _.value });
		e({ selector: `#${n}` });
	}, D = ({ isActive: e, action: t } = {}) => {
		e ? (m.value = !0, p.value = t, setTimeout(() => {
			f(), E();
		}), d("toggleMultipleActions", {
			isActive: e,
			action: t
		})) : (m.value ? T() : m.value = !0, setTimeout(() => {
			f(), E();
		}), d("toggleMultipleActions", {
			isActive: e,
			action: t
		}));
	}, O = n(() => c(y.value)), k = n(() => g.value > 0 && g.value === O.value), A = n(() => O.value > 0);
	return {
		areAllRowsSelected: b,
		areAllVisibleRowsSelected: k,
		areSomeRowsSelected: A,
		closeMultipleActionsActive: T,
		currentMultipleActions: p,
		hasMultipleActions: x,
		selectedRows: C,
		selectedRowsIndexes: y,
		setEmptySelectedRowsIndexes: w,
		setSelectedRowsIndexes: ({ rowIndex: e, isAll: t }) => {
			if (t) {
				if (A.value) w();
				else {
					let e = {};
					S.value ? l(g.value, (t) => {
						p.value.isHiddenCallback({
							row: h.value[t],
							rowIndex: t
						}) || (e[t] = !0);
					}) : l(g.value, (t) => {
						e[t] = !0;
					}), y.value = e;
				}
			} else y.value[e] ? delete y.value[e] : y.value[e] = !0;
		},
		toggleBtnAllRows: () => {
			b.value = !b.value, b.value && w();
		},
		toggleMultipleActionsActive: D
	};
}
//#endregion
export { u as default };
