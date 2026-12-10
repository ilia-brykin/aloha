import { getPreviewRightId as e } from "../../utils/utils.js";
import { computed as t, inject as n } from "vue";
// src/ATable/ATablePreviewRight/compositionAPI/IdAPI.js
function r() {
	let r = n("tableId");
	return { idLocal: t(() => e({ tableId: r.value })) };
}
export { r as default };
