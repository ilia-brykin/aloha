import { computed as e } from "vue";
//#region src/ATranslation/compositionAPI/RestAttributesAPI.js
function t({ hasAriaLabel: t, hasAttributesLocal: n, hasPlaceholder: r, hasTextAfter: i, hasTextBefore: a }) {
	return { hasRestAttributes: e(() => t.value || n.value || r.value || i.value || a.value) };
}
//#endregion
export { t as default };
