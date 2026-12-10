import { computed as e, toRef as t } from "vue";
// src/AWizard/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "subType"), i = t(n, "type");
	return { subTypeLocal: e(() => {
		if (r.value) return r.value;
		if (i.value === "line") return "square";
	}) };
}
export { n as default };
