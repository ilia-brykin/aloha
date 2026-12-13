import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../../../filters/filterStripHtml.js";
import { computed as n, toRef as r } from "vue";
//#region src/AWizard/AWizardTab/compositionAPI/HeadingAPI.js
function i(i) {
	let a = r(i, "extra"), o = r(i, "id"), s = r(i, "step"), c = r(i, "stepIconErrorText"), l = r(i, "stepIconWarningText"), u = r(i, "stepIndex"), d = r(i, "stepsCount");
	return {
		headingId: n(() => `${o.value}_${u.value}_heading`),
		headingText: n(() => {
			let n = t(e({
				placeholder: s.value.label,
				extra: a.value
			})), r = e({
				placeholder: "_A_WIZARD_STEP_HEADING_{{stepNumber}}_{{stepsCount}}_{{label}}_",
				extra: {
					label: n,
					stepNumber: u.value + 1,
					stepsCount: d.value
				}
			}), i;
			return s.value.error ? i = c.value : s.value.warning && (i = l.value), i ? `${r} – ${e({ placeholder: i })}` : r;
		})
	};
}
//#endregion
export { i as default };
