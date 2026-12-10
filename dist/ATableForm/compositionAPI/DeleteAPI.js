// src/ATableForm/compositionAPI/DeleteAPI.js
function e(e, { emit: t }) {
	return { onDeleteRow: ({ row: e, rowIndex: n, rowId: r, btnDeleteId: i }) => {
		t("deleteRow", {
			row: e,
			rowIndex: n,
			rowId: r,
			btnDeleteId: i
		});
	} };
}
export { e as default };
