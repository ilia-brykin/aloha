import { isRowActionVisible as e } from "../utils/utils.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { isUndefined as i } from "lodash-es";
//#region src/ATable/compositionAPI/ColumnActionAPI.js
function a(a, { columnActionsWidthDefaultsRemLocal: o = t(() => ({})), columnActionsWidthMinRemLocal: s = () => void 0, columnActionsWidthRemLocal: c = () => void 0, isMobile: l = t(() => !1), rowsLocal: u = n([]) }) {
	let d = r(a, "columnActionsView"), f = r(a, "rowActions"), p = t(() => d.value === "onePlusDropdown"), m = t(() => {
		let t = !1;
		outerLoop: for (let n = 0; n < u.value.length; n++) {
			let r = u.value[n];
			for (let i = 0; i < f.value.length; i++) {
				let a = f.value[i];
				if (e({
					rowAction: a,
					row: r,
					rowIndex: n
				}) && a.type !== "divider") {
					t = !0;
					break outerLoop;
				}
			}
		}
		return t;
	}), h = t(() => !f.value.length || !p.value ? !1 : m.value), g = t(() => i(c.value) ? h.value && d.value === "onePlusDropdown" ? o.value.onePlusDropdown : o.value.default : c.value), _ = t(() => i(s.value) ? h.value && d.value === "onePlusDropdown" ? o.value.onePlusDropdownMin : o.value.min : s.value);
	return {
		columnActionsBtnGroupMaxWidthStyle: t(() => {
			let e = o.value.btnGroupMaxWidth;
			if (!l.value && d.value !== "dropdown" && !i(e)) return `max-width: ${e}px`;
		}),
		columnActionsWidthLocal: g,
		columnActionsWidthMinLocal: _,
		isColumnActionWide: h
	};
}
//#endregion
export { a as default };
