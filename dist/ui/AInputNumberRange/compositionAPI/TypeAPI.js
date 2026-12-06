import { computed as e, toRef as t } from "vue";
//#region src/ui/AInputNumberRange/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "type");
	return { typeLocal: e(() => r.value.replace("Range", "")) };
}
//#endregion
export { n as default };
