import { computed as e, resolveComponent as t, toRef as n } from "vue";
// src/AElement/compositionAPI/TagAPI.js
var r = {
	button: "button",
	submit: "button",
	reset: "button",
	link: "a",
	text: "span"
};
function i(i, { isRouterLink: a = e(() => !1) }) {
	let o = n(i, "tag"), s = n(i, "type");
	return { tagLocal: e(() => o.value ? o.value : a.value ? t("RouterLink") : r[s.value] || "span") };
}
export { i as default };
