import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/NumberAPI.js
function n(n, { isStepActive: r = e(() => !1) }) {
	let i = t(n, "isMobile"), a = t(n, "isStepNumberVisible"), o = t(n, "showOnlyActiveStepMobile"), s = t(n, "stepIndex"), c = e(() => s.value + 1), l = e(() => i.value && o.value && r.value);
	return {
		stepNumber: c,
		stepNumberText: e(() => a.value ? l.value ? "_A_WIZARD_STEP_NUMBER_OF_{{stepActive}}_{{stepsCount}}_" : c.value : "")
	};
}
//#endregion
export { n as default };
