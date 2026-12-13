import { computed as e, toRef as t } from "vue";
import { union as n } from "lodash-es";
//#region src/AFilters/AFilters/compositionAPI/ExcludeRenderAttributesAPI.js
function r(r) {
	let i = t(r, "excludeRenderAttributes"), a = ["alwaysVisible"];
	return { excludeRenderAttributesComputed: e(() => n(a, i.value)) };
}
//#endregion
export { r as default };
