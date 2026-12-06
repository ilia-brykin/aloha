import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/DisabledAPI.js
function n(n) {
	let r = t(n, "step"), i = t(n, "stepIndex"), a = t(n, "stepActiveComputed"), o = t(n, "isForwardStepButtonDisabled"), s = t(n, "isBackStepButtonDisabled"), c = t(n, "isForwardButtonDisabled"), l = t(n, "isBackButtonDisabled"), u = e(() => i.value < a.value), d = e(() => i.value > a.value);
	return { isStepDisabled: e(() => r.value.disabled ? !0 : d.value ? c.value || o.value : u.value ? l.value || s.value : !1) };
}
//#endregion
export { n as default };
