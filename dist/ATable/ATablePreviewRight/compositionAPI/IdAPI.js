import { getPreviewRightId as e } from "../../utils/utils.js";
import { computed as t, inject as n } from "vue";
//#region src/ATable/ATablePreviewRight/compositionAPI/IdAPI.js
function r() {
	let r = n("tableId");
	return { idLocal: t(() => e({ tableId: r.value })) };
}
//#endregion
export { r as default };
