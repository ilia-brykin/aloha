import { computed as e, inject as t } from "vue";
// src/ATable/ATableSortingAdditional/compositionAPI/AttributesAPI.js
function n() {
	let n = t("tableId");
	return {
		excludeRenderAttributes: ["additionalProps"],
		idPrefix: e(() => `${n.value}_`)
	};
}
export { n as default };
