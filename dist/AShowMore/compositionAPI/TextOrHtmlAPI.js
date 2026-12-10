import { computed as e, toRef as t } from "vue";
// src/AShowMore/compositionAPI/TextOrHtmlAPI.js
function n(n, { textLocal: r = e(() => void 0) }) {
	let i = t(n, "safeHtml"), a = t(n, "html");
	return { isTextOrHtmlVisible: e(() => !!(r.value || i.value || a.value)) };
}
export { n as default };
