import { computed as e, toRef as t } from "vue";
// src/ui/ASelect/compositionAPI/ModeAPI.js
function n(n) {
	let r = t(n, "mode");
	return { isModeOnePerGroup: e(() => r.value === "one_per_group") };
}
export { n as default };
