import { computed as e, toRef as t } from "vue";
//#region src/ATableForm/ATableFormCellAction/compositionAPI/StylesAPI.js
function n(n) {
	let r = t(n, "hasActiveEditRow"), i = t(n, "isDeletable"), a = t(n, "isDeletableConfirm"), o = t(n, "isEditable"), s = t(n, "isActiveEditMode"), c = t(n, "widths");
	return { columnStyles: e(() => {
		let e = i.value || a.value, t = r.value || s.value || o.value && e ? c.value.actionsColumnDouble : c.value.actionsColumnSingle;
		return {
			maxWidth: `${t}px`,
			minWidth: `${t}px`,
			width: `${t}px`
		};
	}) };
}
//#endregion
export { n as default };
