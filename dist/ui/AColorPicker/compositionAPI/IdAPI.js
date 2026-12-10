import { computed as e } from "vue";
// src/ui/AColorPicker/compositionAPI/IdAPI.js
function t({ htmlIdLocal: t = e(() => "") }) {
	return {
		labelId: e(() => `${t.value}_label`),
		valueId: e(() => `${t.value}_value`)
	};
}
export { t as default };
