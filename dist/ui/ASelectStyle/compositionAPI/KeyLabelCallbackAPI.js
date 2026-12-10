import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
// src/ui/ASelectStyle/compositionAPI/KeyLabelCallbackAPI.js
function t() {
	return { keyLabelCallback: ({ item: t }) => `${e({ placeholder: t.label })} (<code>${t.value}</code>)` };
}
export { t as default };
