import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardStep/compositionAPI/LinkClassAPI.js
function n(n, { isStepActive: r = e(() => !1), isStepBeforeActive: i = e(() => !1), isStepDisabled: a = e(() => !1), isStepVisited: o = e(() => !1) }) {
	let s = t(n, "step");
	return { linkClass: e(() => {
		let e = !r.value && !a.value;
		return ["a_wizard__step__link", {
			active: r.value,
			before_active: i.value,
			default: a.value || e && !o.value,
			done: e && o.value,
			upcoming: e && !o.value,
			error: s.value.error,
			warning: s.value.warning
		}];
	}) };
}
//#endregion
export { n as default };
