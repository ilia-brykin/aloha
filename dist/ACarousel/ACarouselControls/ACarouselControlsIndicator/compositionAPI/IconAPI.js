import { getComponentOption as e } from "../../../../plugins/AComponentsPlugin.js";
import { CAROUSEL_ICONS as t } from "../../../utils/icons.js";
import { computed as n, toRef as r } from "vue";
//#region src/ACarousel/ACarouselControls/ACarouselControlsIndicator/compositionAPI/IconAPI.js
function i(i) {
	let a = r(i, "indicatorsType");
	return { indicatorIcon: n(() => e("ACarousel", "icons", {})[a.value] ?? t[a.value]) };
}
//#endregion
export { i as default };
