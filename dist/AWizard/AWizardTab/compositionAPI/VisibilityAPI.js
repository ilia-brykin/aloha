import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardTab/compositionAPI/VisibilityAPI.js
function n(n, { isStepActive: r = e(() => !1) }) {
	let i = t(n, "stepsVisitedComputed"), a = t(n, "stepIndex"), o = e(() => r.value ? "" : "display: none;");
	return {
		isStepRender: e(() => r.value || i.value[a.value]),
		styleStep: o
	};
}
//#endregion
export { n as default };
