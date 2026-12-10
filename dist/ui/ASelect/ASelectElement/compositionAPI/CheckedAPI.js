import { computed as e, toRef as t } from "vue";
// src/ui/ASelect/ASelectElement/compositionAPI/CheckedAPI.js
function n(n, { valueLocal: r = e(() => void 0) }) {
	let i = t(n, "type"), a = t(n, "modelValue");
	return { isChecked: e(() => i.value === "multiselect" ? !!(a.value && a.value.indexOf(r.value) !== -1) : a.value === r.value) };
}
export { n as default };
