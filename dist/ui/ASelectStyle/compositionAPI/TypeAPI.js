import { computed as e, toRef as t } from "vue";
// src/ui/ASelectStyle/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "type");
	return { typeLocal: e(() => r.value === "selectStyle" ? "select" : r.value === "multiselectStyle" ? "multiselect" : r.value) };
}
export { n as default };
