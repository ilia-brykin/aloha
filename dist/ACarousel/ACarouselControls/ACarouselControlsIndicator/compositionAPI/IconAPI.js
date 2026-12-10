import { CAROUSEL_ICONS as e } from "../../../utils/icons.js";
import { getComponentOption as t } from "../../../../plugins/AComponentsPlugin.js";
import { computed as n, toRef as r } from "vue";
// src/ACarousel/ACarouselControls/ACarouselControlsIndicator/compositionAPI/IconAPI.js
function i(i) {
	let a = r(i, "indicatorsType");
	return { indicatorIcon: n(() => t("ACarousel", "icons", {})[a.value] ?? e[a.value]) };
}
export { i as default };
