import { computed as e } from "vue";
//#region src/ui/AColorPicker/compositionAPI/IdAPI.js
function t({ htmlIdLocal: t = e(() => "") }) {
	return {
		labelId: e(() => `${t.value}_label`),
		valueId: e(() => `${t.value}_value`)
	};
}
//#endregion
export { t as default };
