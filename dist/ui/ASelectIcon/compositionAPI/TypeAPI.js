import { computed as e, toRef as t } from "vue";
//#region src/ui/ASelectIcon/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "type");
	return { typeLocal: e(() => r.value === "selectIcon" ? "select" : r.value === "multiselectIcon" ? "multiselect" : r.value) };
}
//#endregion
export { n as default };
