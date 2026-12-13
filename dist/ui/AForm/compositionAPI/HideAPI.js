import { computed as e, toRef as t } from "vue";
//#region src/ui/AForm/compositionAPI/HideAPI.js
function n(n) {
	let r = t(n, "isHide");
	return { styleFormHide: e(() => r.value ? "display: none;" : "") };
}
//#endregion
export { n as default };
