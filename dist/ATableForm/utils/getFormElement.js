import { isFunction as e } from "lodash-es";
//#region src/ATableForm/utils/getFormElement.js
function t({ column: t, columnIndex: n, isCreateMode: r, isEditMode: i, row: a, rowData: o, rowIndex: s, rows: c }) {
	let l = t?.formElement || {};
	return !i || r || !e(t?.formElementEditPropsCallback) ? l : {
		...l,
		...t.formElementEditPropsCallback({
			column: t,
			columnIndex: n,
			row: a,
			rowData: o,
			rowIndex: s,
			rows: c
		})
	};
}
//#endregion
export { t as default };
