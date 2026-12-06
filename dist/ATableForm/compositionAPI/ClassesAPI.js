import { computed as e, toRef as t } from "vue";
//#region src/ATableForm/compositionAPI/ClassesAPI.js
function n(n) {
	let r = t(n, "actionsClasses");
	return { actionsClassesLocal: e(() => ({
		delete: "a_btn a_btn_transparent_danger",
		edit: "a_btn a_btn_transparent_primary",
		editCancel: "a_btn a_btn_transparent_primary",
		editSave: "a_btn a_btn_transparent_primary",
		addRow: "a_btn a_btn_outline_primary",
		...r.value
	})) };
}
//#endregion
export { n as default };
