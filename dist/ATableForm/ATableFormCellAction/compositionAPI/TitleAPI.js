import { computed as e, toRef as t } from "vue";
import { get as n, isFunction as r } from "lodash-es";
//#region src/ATableForm/ATableFormCellAction/compositionAPI/TitleAPI.js
function i(i) {
	let a = t(i, "row"), o = t(i, "rowIndex"), s = t(i, "texts"), c = t(i, "actionsTitleCallback");
	return {
		deleteTitle: e(() => {
			let e = n(c.value, "delete");
			return r(e) ? e({
				row: a.value,
				rowIndex: o.value
			}) : s.value.actionDelete;
		}),
		editTitle: e(() => {
			let e = n(c.value, "edit");
			return r(e) ? e({
				row: a.value,
				rowIndex: o.value
			}) : s.value.actionEdit;
		})
	};
}
//#endregion
export { i as default };
