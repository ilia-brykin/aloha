import { computed as e, toRef as t } from "vue";
// src/ui/compositionApi/UiDisabledAPI.js
function n(n) {
	let r = t(n, "disabled");
	return { disabledAttribut: e(() => {
		if (r.value === !0) return !0;
	}) };
}
export { n as default };
