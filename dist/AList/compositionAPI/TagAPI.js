import { computed as e, toRef as t } from "vue";
//#region src/AList/compositionAPI/TagAPI.js
function n(n) {
	let r = t(n, "tag"), i = t(n, "isHtml");
	return { tagLocal: e(() => !i.value && (r.value === "ul" || r.value === "ol") ? "span" : r.value) };
}
//#endregion
export { n as default };
