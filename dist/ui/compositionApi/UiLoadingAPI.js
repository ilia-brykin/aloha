import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ui/compositionApi/UiLoadingAPI.js
function r(r, { loadingDataFromServer: i = t(!1) }) {
	let a = n(r, "loading");
	return { loadingLocal: e(() => !!(a.value || i.value)) };
}
//#endregion
export { r as default };
