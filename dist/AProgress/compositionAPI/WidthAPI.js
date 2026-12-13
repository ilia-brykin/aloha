import { computed as e, toRef as t } from "vue";
//#region src/AProgress/compositionAPI/WidthAPI.js
function n(n) {
	let r = t(n, "min"), i = t(n, "max"), a = t(n, "value");
	return { widthPercent: e(() => (a.value - r.value) / (i.value - r.value) * 100) };
}
//#endregion
export { n as default };
