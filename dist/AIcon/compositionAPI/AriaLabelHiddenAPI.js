import { computed as e, toRef as t } from "vue";
//#region src/AIcon/compositionAPI/AriaLabelHiddenAPI.js
function n(n) {
	let r = t(n, "ariLabel");
	return { attributesAriaLabelHidden: e(() => r.value ? { "aria-label": r.value } : { "aria-hidden": !0 }) };
}
//#endregion
export { n as default };
