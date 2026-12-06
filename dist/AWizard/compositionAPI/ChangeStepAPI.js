import { toRef as e } from "vue";
//#region src/AWizard/compositionAPI/ChangeStepAPI.js
function t(t, { emit: n }) {
	let r = e(t, "steps");
	return { changeStep: ({ stepIndex: e, previousStepIndex: t }) => {
		n("changeStep", {
			step: r.value[e],
			stepIndex: e,
			previousStepIndex: t
		});
	} };
}
//#endregion
export { t as default };
