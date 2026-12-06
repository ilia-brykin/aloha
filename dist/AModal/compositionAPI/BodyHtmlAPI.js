import { computed as e, toRef as t } from "vue";
//#region src/AModal/compositionAPI/BodyHtmlAPI.js
function n(n) {
	let r = t(n, "bodyHtml"), i = t(n, "id");
	return { bodyHtmlId: e(() => {
		if (r.value) return `${i.value}_body_html`;
	}) };
}
//#endregion
export { n as default };
