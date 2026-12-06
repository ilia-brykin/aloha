import { AKeyId as e } from "../../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/IdAPI.js
function r(r) {
	let i = n(r, "parentHtmlId"), a = n(r, "modelIndex"), o = n(r, "mode"), s = n(r, "modelItem");
	return { idLocal: t(() => o.value === "list" ? `${i.value}_${a.value}` : `${i.value}_${s.value[e]}`) };
}
//#endregion
export { r as default };
