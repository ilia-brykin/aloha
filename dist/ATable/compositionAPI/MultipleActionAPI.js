import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import { getMultipleButtonId as t, getMultiplePanelId as n } from "../utils/utils.js";
import { computed as r, ref as i, toRef as a } from "vue";
import { filter as o, get as s, isFunction as c, size as l, times as u } from "lodash-es";
//#region src/ATable/compositionAPI/MultipleActionAPI.js
function d(d, { emit: f }, { checkVisibleColumns: p = () => {}, currentMultipleActions: m = i(void 0), isMultipleActionsActive: h = i(void 0), rowsLocalAll: g = r(() => []), rowsLocalLength: _ = r(() => 0) }) {
	let v = a(d, "id"), y = a(d, "multipleActions"), b = i({}), x = i(!1), S = r(() => y.value.length > 0), C = r(() => c(s(m.value, "isHiddenCallback"))), w = r(() => o(g.value, (e, t) => b.value[t])), T = () => {
		b.value = {};
	}, E = () => {
		h.value = !1, m.value = void 0, x.value = !1, T();
	}, D = () => {
		if (window.isScrollDisabled) return;
		let t = n({ tableId: v.value });
		e({ selector: `#${t}` });
	}, O = () => {
		window.isScrollDisabled || e({ selector: `#${t({ tableId: v.value })}` });
	}, k = ({ isActive: e, action: t } = {}) => {
		e ? (h.value = !0, m.value = t, setTimeout(() => {
			p(), D();
		}), f("toggleMultipleActions", {
			isActive: e,
			action: t
		})) : (h.value ? E() : h.value = !0, setTimeout(() => {
			p(), h.value ? D() : O();
		}), f("toggleMultipleActions", {
			isActive: e,
			action: t
		}));
	}, A = r(() => l(b.value)), j = r(() => _.value > 0 && _.value === A.value), M = r(() => A.value > 0);
	return {
		areAllRowsSelected: x,
		areAllVisibleRowsSelected: j,
		areSomeRowsSelected: M,
		closeMultipleActionsActive: E,
		currentMultipleActions: m,
		hasMultipleActions: S,
		selectedRows: w,
		selectedRowsIndexes: b,
		setEmptySelectedRowsIndexes: T,
		setSelectedRowsIndexes: ({ rowIndex: e, isAll: t }) => {
			if (t) {
				if (M.value) T();
				else {
					let e = {};
					C.value ? u(_.value, (t) => {
						m.value.isHiddenCallback({
							row: g.value[t],
							rowIndex: t
						}) || (e[t] = !0);
					}) : u(_.value, (t) => {
						e[t] = !0;
					}), b.value = e;
				}
			} else b.value[e] ? delete b.value[e] : b.value[e] = !0;
		},
		toggleBtnAllRows: () => {
			x.value = !x.value, x.value && T();
		},
		toggleMultipleActionsActive: k
	};
}
//#endregion
export { d as default };
