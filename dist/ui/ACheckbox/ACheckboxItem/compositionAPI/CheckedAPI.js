import { computed as e, toRef as t } from "vue";
// src/ui/ACheckbox/ACheckboxItem/compositionAPI/CheckedAPI.js
function n(n, { valueLocal: r = e(() => void 0) }) {
	let i = t(n, "modelValue");
	return { isChecked: e(() => i.value && i.value.indexOf(r.value) !== -1) };
}
export { n as default };
