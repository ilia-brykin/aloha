import { computed as e, toRef as t } from "vue";
//#region src/AWizard/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "subType"), i = t(n, "type");
	return { subTypeLocal: e(() => {
		if (r.value) return r.value;
		if (i.value === "line") return "square";
	}) };
}
//#endregion
export { n as default };
