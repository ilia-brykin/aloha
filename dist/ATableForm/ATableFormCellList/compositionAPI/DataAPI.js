import e from "../../utils/getFormElement.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r, isNil as i } from "lodash-es";
//#region src/ATableForm/ATableFormCellList/compositionAPI/DataAPI.js
function a(e, { isEditMode: t, isRowDisabled: n } = {}) {
	let i = r(e || {});
	return i.useRowReadonly && (i.readonly = !t), i.children?.length && (i.children = i.children.map((e) => a(e, { isEditMode: t }))), n && (i.disabled = !0), i;
}
function o(r) {
	let o = n(r, "columns"), s = n(r, "isCreateMode"), c = n(r, "isEditable"), l = n(r, "isEditMode"), u = n(r, "row"), d = n(r, "rowData"), f = n(r, "rowIndex"), p = n(r, "rows");
	return { dataForm: t(() => {
		let t = c.value && !l.value;
		return o.value.map((n, r) => {
			let o = a(e({
				column: n,
				columnIndex: r,
				isCreateMode: s.value,
				isEditMode: l.value,
				row: u.value,
				rowData: d.value || u.value,
				rowIndex: f.value,
				rows: p.value
			}), {
				isEditMode: l.value,
				isRowDisabled: t
			});
			return o.id = n.id, i(o.label) && (o.label = n.label), o["data-column-id"] = n.id, o;
		});
	}) };
}
//#endregion
export { o as default };
