import { computed as e, toRef as t } from "vue";
//#region src/ATable/ATableTdAction/compositionAPI/RowNumberAPI.js
function n(n) {
	let r = t(n, "rowIndex");
	return { rowNumber: e(() => r.value + 1) };
}
//#endregion
export { n as default };
