import { ref as e, toRef as t } from "vue";
// src/ui/AColorPicker/compositionAPI/ClearAPI.js
function n(n, { changeModel: r = () => {}, toggleRef: i = e(void 0) }) {
	let a = t(n, "modelUndefined");
	return { clearModelFromToggle: () => {
		r({
			model: a.value,
			triggerDetails: "clear"
		}), i.value?.focus();
	} };
}
export { n as default };
