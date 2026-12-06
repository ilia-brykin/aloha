import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/StatusTextAPI.js
function n(n, { isStepActive: r = t(() => !1), isStepVisited: i = t(() => !1), titleIconErrorWarning: a = t(() => void 0) }) {
	return { statusText: t(() => {
		let t = "_A_WIZARD_STEP_UPCOMING_";
		return r.value ? t = "_A_WIZARD_STEP_ACTIVE_" : i.value && (t = "_A_WIZARD_STEP_VISITED_"), [t, a.value].filter(Boolean).map((t) => e({ placeholder: t })).join(", ");
	}) };
}
//#endregion
export { n as default };
