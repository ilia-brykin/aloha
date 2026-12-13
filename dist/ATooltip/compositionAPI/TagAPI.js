import { computed as e, resolveComponent as t, toRef as n } from "vue";
//#region src/ATooltip/compositionAPI/TagAPI.js
var r = ["RouterLink", "router-link"];
function i(i) {
	let a = n(i, "tag");
	return { tagLocal: e(() => r.indexOf(a.value) === -1 ? a.value : t(a.value)) };
}
//#endregion
export { i as default };
