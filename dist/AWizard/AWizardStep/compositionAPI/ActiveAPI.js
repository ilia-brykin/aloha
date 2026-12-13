import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/ActiveAPI.js
function n(n) {
	let r = t(n, "stepIndex"), i = t(n, "stepActiveComputed"), a = t(n, "stepsVisitedComputed"), o = e(() => i.value === r.value), s = e(() => r.value < i.value);
	return {
		isStepActive: o,
		isStepBeforeActive: s,
		isStepVisited: e(() => a.value ? !!a.value[r.value] : s.value)
	};
}
//#endregion
export { n as default };
