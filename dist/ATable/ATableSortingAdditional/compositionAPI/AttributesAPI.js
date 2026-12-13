import { computed as e, inject as t } from "vue";
//#region src/ATable/ATableSortingAdditional/compositionAPI/AttributesAPI.js
function n() {
	let n = t("tableId");
	return {
		excludeRenderAttributes: ["additionalProps"],
		idPrefix: e(() => `${n.value}_`)
	};
}
//#endregion
export { n as default };
