import { computed as e } from "vue";
//#region src/ATranslation/compositionAPI/AttributesAPI.js
function t({ htmlLocalOptions: t = e(() => void 0), textLocalOptions: n = e(() => ({})), titleLocalOptions: r = e(() => ({})) }) {
	let i = e(() => n.value?.dataTranslateText || t.value?.dataTranslateSafeHtml || t.value?.dataTranslateHtml || r.value?.title);
	return {
		attributesLocal: e(() => {
			let e = {};
			return n.value?.dataTranslateText ? e["data-translate-text"] = n.value.dataTranslateText : t.value?.dataTranslateSafeHtml ? e["data-translate-safe-html"] = t.value.dataTranslateSafeHtml : t.value?.dataTranslateHtml && (e["data-translate-html"] = t.value.dataTranslateHtml), r.value.title && (e.title = r.value.title, r.value.dataTranslateTitle && (e["data-translate-title"] = r.value.dataTranslateTitle)), e;
		}),
		hasAttributesLocal: i
	};
}
//#endregion
export { t as default };
