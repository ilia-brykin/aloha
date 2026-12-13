import { computed as e, toRef as t } from "vue";
//#region src/AModal/compositionAPI/SizeAPI.js
function n(n) {
	let r = t(n, "size");
	return { sizeClass: e(() => {
		if (r.value) return `a_modal_${r.value}`;
	}) };
}
//#endregion
export { n as default };
