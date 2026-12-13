import { computed as e, toRef as t } from "vue";
import { get as n, isFunction as r } from "lodash-es";
//#region src/ATableForm/ATableFormCellAction/compositionAPI/HiddenAPI.js
function i(i) {
	let a = t(i, "actionsHideCallback"), o = t(i, "row"), s = t(i, "rowIndex");
	return {
		isDeleteHidden: e(() => {
			let e = n(a.value, "delete");
			return r(e) ? e({
				row: o.value,
				rowIndex: s.value
			}) : !1;
		}),
		isEditHidden: e(() => {
			let e = n(a.value, "edit");
			return r(e) ? e({
				row: o.value,
				rowIndex: s.value
			}) : !1;
		})
	};
}
//#endregion
export { i as default };
