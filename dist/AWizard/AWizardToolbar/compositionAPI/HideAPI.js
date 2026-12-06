import { computed as e, toRef as t } from "vue";
//#region src/AWizard/AWizardToolbar/compositionAPI/HideAPI.js
function n(n, { isStepActiveFirst: r = e(() => !1), isStepActiveLast: i = e(() => !1) }) {
	let a = t(n, "isForwardButtonHide"), o = t(n, "isBackButtonHide"), s = t(n, "isForwardLastButtonHide"), c = t(n, "isBackFirstButtonHide");
	return {
		isBackButtonHideLocal: e(() => o.value ? !0 : r.value && c.value),
		isForwardButtonHideLocal: e(() => a.value ? !0 : i.value && s.value)
	};
}
//#endregion
export { n as default };
