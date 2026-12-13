import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { cloneDeep as i, isFunction as a } from "lodash-es";
//#region src/ATableForm/compositionAPI/EditAPI.js
var o = (e) => e?.required ? !0 : e?.children?.some(o) || !1;
function s(s, { columnsVisible: c = t(() => []), getRowKey: l = () => {}, isAddRowActive: u = n(!1) }) {
	let d = r(s, "addRow"), f = r(s, "isAddable"), p = r(s, "isEditable"), m = r(s, "prepareEditModel"), h = r(s, "rows"), g = n(void 0), _ = n(void 0), v = n(void 0), y = t(() => !!g.value || u.value), b = t(() => f.value ? a(d.value) : !1), x = t(() => !p.value && !f.value ? !1 : c.value.some((e) => o(e.formElement))), S = (e) => {
		if (!a(m.value)) return;
		let t = m.value(e);
		if (t?.model !== void 0) return i(t.model);
	};
	return {
		activeEditFocusColumnId: v,
		activeEditRowKey: g,
		activeEditModel: _,
		canAddRow: b,
		hasActiveEditRow: y,
		hasRequiredEditableColumns: x,
		isAddRowActive: u,
		onAddRow: () => {
			!y.value && b.value && (g.value = void 0, _.value = S({ rows: h.value }), v.value = void 0, u.value = !0);
		},
		onCancelEditRow: ({ trigger: t, id: n } = {}) => {
			g.value = void 0, _.value = void 0, v.value = void 0, u.value = !1, t === "cancel" ? setTimeout(() => {
				e({ selector: `#${n}_edit` });
			}) : t === "save" && setTimeout(() => {
				e({ selector: `#${n}` });
			});
		},
		onEditRow: ({ focusColumnId: e, row: t, rowIndex: n }) => {
			u.value || (_.value = S({
				row: t,
				rowIndex: n,
				rows: h.value
			}), v.value = e, g.value = l({
				row: t,
				rowIndex: n
			}));
		}
	};
}
//#endregion
export { s as default };
