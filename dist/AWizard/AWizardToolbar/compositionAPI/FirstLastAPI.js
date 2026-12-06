import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardToolbar/compositionAPI/FirstLastAPI.js
function n(n) {
	let r = t(n, "steps"), i = t(n, "stepActiveComputed");
	return {
		isStepActiveFirst: e(() => i.value === 0),
		isStepActiveLast: e(() => i.value === r.value.length - 1)
	};
}
//#endregion
export { n as default };
