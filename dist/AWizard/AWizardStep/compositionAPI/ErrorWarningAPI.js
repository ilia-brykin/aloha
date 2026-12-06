import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/ErrorWarningAPI.js
function n(n) {
	let r = t(n, "step"), i = t(n, "stepIconError"), a = t(n, "stepIconErrorText"), o = t(n, "stepIconWarning"), s = t(n, "stepIconWarningText");
	return {
		iconErrorWarning: e(() => {
			if (r.value.error) return i.value;
			if (r.value.warning) return o.value;
		}),
		titleIconErrorWarning: e(() => {
			if (r.value.error) return a.value;
			if (r.value.warning) return s.value;
		})
	};
}
//#endregion
export { n as default };
