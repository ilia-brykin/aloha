import { computed as e, toRef as t } from "vue";
// src/ui/compositionApi/UiTextAfterLabelAPI.js
function n(n) {
	let r = t(n, "required");
	return { textAfterLabel: e(() => r.value ? "*" : "") };
}
export { n as default };
