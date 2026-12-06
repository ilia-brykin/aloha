import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/EventsAPI.js
function n(n, { emit: r }, { isStepDisabled: i = e(() => !1) }) {
	let a = t(n, "step"), o = t(n, "stepIndex");
	return { onClick: (e) => {
		i.value || r("onStepClick", {
			$event: e,
			step: a.value,
			stepIndex: o.value
		});
	} };
}
//#endregion
export { n as default };
