import { computed as e, toRef as t } from "vue";
//#region src/ui/ASelect/compositionAPI/ModeAPI.js
function n(n) {
	let r = t(n, "mode");
	return { isModeOnePerGroup: e(() => r.value === "one_per_group") };
}
//#endregion
export { n as default };
