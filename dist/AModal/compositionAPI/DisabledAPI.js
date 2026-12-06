import { computed as e, toRef as t } from "vue";
//#region src/AModal/compositionAPI/DisabledAPI.js
function n(n) {
	let r = t(n, "disabled"), i = t(n, "loading");
	return { disabledLocal: e(() => r.value || i.value) };
}
//#endregion
export { n as default };
