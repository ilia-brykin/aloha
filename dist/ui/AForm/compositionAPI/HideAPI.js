import { computed as e, toRef as t } from "vue";
// src/ui/AForm/compositionAPI/HideAPI.js
function n(n) {
	let r = t(n, "isHide");
	return { styleFormHide: e(() => r.value ? "display: none;" : "") };
}
export { n as default };
