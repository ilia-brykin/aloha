import { computed as e, toRef as t } from "vue";
// src/AIcon/compositionAPI/AriaLabelHiddenAPI.js
function n(n) {
	let r = t(n, "ariLabel");
	return { attributesAriaLabelHidden: e(() => r.value ? { "aria-label": r.value } : { "aria-hidden": !0 }) };
}
export { n as default };
