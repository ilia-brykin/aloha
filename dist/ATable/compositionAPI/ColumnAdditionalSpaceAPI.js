import { computed as e, inject as t, toRef as n } from "vue";
import { isNil as r } from "lodash-es";
//#region src/ATable/compositionAPI/ColumnAdditionalSpaceAPI.js
function i(i) {
	let a = n(i, "column"), o = t("columnsVisibleAdditionalSpaceForOneGrow", 0), s = e(() => r(a.value.grow) ? 1 : a.value.grow);
	return { additionalWidthForCurrentColumn: e(() => o.value * s.value) };
}
//#endregion
export { i as default };
