import { computed as e, toRef as t } from "vue";
// src/ui/AInput/compositionAPI/ColorAPI.js
function n(n) {
	let r = t(n, "modelValue"), i = t(n, "type");
	return { modelValueLocal: e(() => i.value === "color" && !r.value ? "#000000" : r.value) };
}
export { n as default };
