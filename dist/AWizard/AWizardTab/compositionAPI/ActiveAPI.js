import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardTab/compositionAPI/ActiveAPI.js
function n(n) {
	let r = t(n, "stepIndex"), i = t(n, "stepActiveComputed");
	return { isStepActive: e(() => r.value === i.value) };
}
//#endregion
export { n as default };
