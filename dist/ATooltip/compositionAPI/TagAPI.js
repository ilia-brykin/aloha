import { computed as e, resolveComponent as t, toRef as n } from "vue";
// src/ATooltip/compositionAPI/TagAPI.js
var r = ["RouterLink", "router-link"];
function i(i) {
	let a = n(i, "tag");
	return { tagLocal: e(() => r.indexOf(a.value) === -1 ? a.value : t(a.value)) };
}
export { i as default };
