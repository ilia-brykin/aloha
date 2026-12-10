import { computed as e, toRef as t } from "vue";
// src/ASpinner/compositionAPI/ClassAPI.js
function n(n) {
	let r = t(n, "size");
	return { classSize: e(() => {
		if (r.value) return `a_spinner_size_${r.value}`;
	}) };
}
export { n as default };
