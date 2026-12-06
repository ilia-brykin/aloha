import { computed as e, toRef as t } from "vue";
//#region src/ATableForm/ATableFormCellAction/compositionAPI/IdsAPI.js
function n(n) {
	let r = t(n, "id"), i = e(() => `${r.value}_delete`), a = e(() => `${r.value}_edit`);
	return {
		idBtnCancel: e(() => `${r.value}_cancel`),
		idBtnDelete: i,
		idBtnEdit: a,
		idBtnSave: e(() => `${r.value}_save`)
	};
}
//#endregion
export { n as default };
