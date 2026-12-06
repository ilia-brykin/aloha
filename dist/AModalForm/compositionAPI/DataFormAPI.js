import { computed as e, toRef as t } from "vue";
//#region src/AModalForm/compositionAPI/DataFormAPI.js
function n(n) {
	let r = t(n, "dataForm");
	return { hasDataForm: e(() => r.value.length > 0) };
}
//#endregion
export { n as default };
