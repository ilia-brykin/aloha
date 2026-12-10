import { computed as e, toRef as t } from "vue";
// src/AList/compositionAPI/TagAPI.js
function n(n) {
	let r = t(n, "tag"), i = t(n, "isHtml");
	return { tagLocal: e(() => !i.value && (r.value === "ul" || r.value === "ol") ? "span" : r.value) };
}
export { n as default };
