import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ADisclosure/compositionAPI/TextOrHtmlAPI.js
function r(r, { isOpen: i = t(!1) }) {
	let a = n(r, "htmlLess"), o = n(r, "htmlMore"), s = n(r, "safeHtmlLess"), c = n(r, "safeHtmlMore"), l = n(r, "textLess"), u = n(r, "textMore"), d = e(() => i.value ? o.value : a.value), f = e(() => i.value ? c.value : s.value), p = e(() => i.value ? u.value : l.value);
	return {
		htmlLocal: d,
		isTextOrHtmlVisible: e(() => !!(p.value || f.value || d.value)),
		safeHtmlLocal: f,
		textLocal: p
	};
}
//#endregion
export { r as default };
