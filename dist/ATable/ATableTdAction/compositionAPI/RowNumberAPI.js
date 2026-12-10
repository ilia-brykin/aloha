import { computed as e, toRef as t } from "vue";
// src/ATable/ATableTdAction/compositionAPI/RowNumberAPI.js
function n(n) {
	let r = t(n, "rowIndex");
	return { rowNumber: e(() => r.value + 1) };
}
export { n as default };
