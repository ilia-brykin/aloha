import { nextTick as e, toRef as t } from "vue";
//#region src/AWizard/compositionAPI/FocusAPI.js
function n(n) {
	let r = t(n, "hasFocusJump"), i = t(n, "id"), a = (e) => document.getElementById(`${i.value}_${e}_heading`);
	return {
		setFocusToActiveStep: ({ stepActive: t }) => {
			r.value && !window.isScrollDisabled && e(() => {
				a(t)?.focus();
			});
		},
		setFocusToInvalid: ({ stepActive: t }) => {
			e(() => {
				(document.getElementById(`${i.value}_${t}_content`)?.querySelector(".a_errors, [aria-invalid=\"true\"]") || a(t))?.focus();
			});
		}
	};
}
//#endregion
export { n as default };
