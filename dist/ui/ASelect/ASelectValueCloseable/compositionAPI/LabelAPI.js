import { getTranslatedText as e } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyLabel as t } from "../../../../const/AKeys.js";
import { computed as n, toRef as r } from "vue";
//#region src/ui/ASelect/ASelectValueCloseable/compositionAPI/LabelAPI.js
function i(i) {
	let a = r(i, "data"), o = r(i, "labelNotFound"), s = r(i, "showNotFound");
	return { currentLabel: n(() => "_a_label" in a.value ? a.value[t] : s.value ? e({ placeholder: o.value }) : "") };
}
//#endregion
export { i as default };
