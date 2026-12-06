import { getTableLabelId as e } from "../../utils/utils.js";
import { computed as t, inject as n } from "vue";
//#region src/ATable/ATableTopPanel/compositionAPI/IdAPI.js
function r() {
	let r = n("tableId");
	return { tableLabelId: t(() => e({ tableId: r.value })) };
}
//#endregion
export { r as default };
