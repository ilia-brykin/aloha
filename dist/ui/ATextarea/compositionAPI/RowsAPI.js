import { computed as e, toRef as t } from "vue";
//#region src/ui/ATextarea/compositionAPI/RowsAPI.js
function n(n) {
	let r = t(n, "isScalable"), i = t(n, "rows");
	return { rowsLocal: e(() => {
		if (i.value) return i.value;
		if (r.value) return 1;
	}) };
}
//#endregion
export { n as default };
