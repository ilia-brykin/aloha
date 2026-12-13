import { computed as e } from "vue";
//#region src/ui/ADatepickerRange/compositionAPI/IdAPI.js
function t({ htmlIdLocal: t = e(() => "") }) {
	return {
		idFrom: e(() => `${t.value}_from`),
		idUntil: e(() => `${t.value}_until`)
	};
}
//#endregion
export { t as default };
