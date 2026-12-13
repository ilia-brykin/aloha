import { computed as e, toRef as t } from "vue";
//#region src/AElement/compositionAPI/LoadingAPI.js
function n(n) {
	let r = t(n, "loading"), i = t(n, "loadingAlign");
	return {
		isLoadingLeft: e(() => r.value && i.value === "left"),
		isLoadingRight: e(() => r.value && i.value === "right")
	};
}
//#endregion
export { n as default };
