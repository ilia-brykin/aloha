import { computed as e, toRef as t } from "vue";
//#region src/AWizard/compositionAPI/StepsAPI.js
function n(n, { stepActiveComputed: r = e(() => 0) }) {
	let i = t(n, "steps"), a = e(() => i.value.length);
	return {
		stepActiveNumber: e(() => r.value + 1),
		stepsCount: a
	};
}
//#endregion
export { n as default };
