import { computed as e, toRef as t } from "vue";
import { get as n, isFunction as r } from "lodash-es";
//#region src/ATableForm/ATableFormCellAction/compositionAPI/DisabledAPI.js
function i(i) {
	let a = t(i, "actionsDisabledCallback"), o = t(i, "hasActiveEditRow"), s = t(i, "isActiveEditMode"), c = t(i, "row"), l = t(i, "rowIndex"), u = e(() => o.value && !s.value);
	return {
		isDeleteDisabled: e(() => {
			if (u.value) return !0;
			let e = n(a.value, "delete");
			return r(e) ? e({
				row: c.value,
				rowIndex: l.value
			}) : !1;
		}),
		isEditDisabled: e(() => {
			if (u.value) return !0;
			let e = n(a.value, "edit");
			return r(e) ? e({
				row: c.value,
				rowIndex: l.value
			}) : !1;
		})
	};
}
//#endregion
export { i as default };
