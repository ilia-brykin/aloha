import { computed as e, toRef as t } from "vue";
//#region src/ASpinner/compositionAPI/ClassAPI.js
function n(n) {
	let r = t(n, "size");
	return { classSize: e(() => {
		if (r.value) return `a_spinner_size_${r.value}`;
	}) };
}
//#endregion
export { n as default };
