import { computed as e, toRef as t } from "vue";
import { isUndefined as n } from "lodash-es";
//#region src/ATable/compositionAPI/TextsAPI.js
function r(r) {
	let i = t(r, "texts");
	return { emptyText: e(() => n(i.value.empty) ? "_A_TABLE_EMPTY_TEXT_" : i.value.empty) };
}
//#endregion
export { r as default };
