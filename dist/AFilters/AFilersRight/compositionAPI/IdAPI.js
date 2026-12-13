import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFilersRight/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id");
	return { idFilterRight: e(() => `${r.value}_filter_right`) };
}
//#endregion
export { n as default };
