import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/AValidatedJson/compositionAPI/TranslateAPI.js
function r(r) {
	let i = n(r, "elementLabel");
	return { elementLabelTranslated: t(() => e({ placeholder: i.value || "_A_VALIDATED_JSON_ELEMENTS_" })) };
}
//#endregion
export { r as default };
