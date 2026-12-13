import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardToolbar/compositionAPI/DisabledAPI.js
function n(n, { isStepActiveFirst: r = e(() => !1), isStepActiveLast: i = e(() => !1) }) {
	let a = t(n, "isBackButtonDisabled"), o = t(n, "isForwardButtonDisabled");
	return {
		isBackButtonDisabledLocal: e(() => r.value ? !0 : a.value),
		isForwardButtonDisabledLocal: e(() => i.value ? !0 : o.value)
	};
}
//#endregion
export { n as default };
