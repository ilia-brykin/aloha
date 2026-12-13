import { computed as e, toRef as t } from "vue";
//#region src/ui/ASelectStyle/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "type");
	return { typeLocal: e(() => r.value === "selectStyle" ? "select" : r.value === "multiselectStyle" ? "multiselect" : r.value) };
}
//#endregion
export { n as default };
