import { computed as e, toRef as t } from "vue";
// src/ui/AInputNumberRange/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "type");
	return { typeLocal: e(() => r.value.replace("Range", "")) };
}
export { n as default };
