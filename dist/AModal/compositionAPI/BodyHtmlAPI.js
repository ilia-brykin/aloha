import { computed as e, toRef as t } from "vue";
// src/AModal/compositionAPI/BodyHtmlAPI.js
function n(n) {
	let r = t(n, "bodyHtml"), i = t(n, "id");
	return { bodyHtmlId: e(() => {
		if (r.value) return `${i.value}_body_html`;
	}) };
}
export { n as default };
