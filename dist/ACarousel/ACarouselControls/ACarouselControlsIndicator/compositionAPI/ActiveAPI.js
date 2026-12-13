import { AKeyChildren as e, AKeyId as t } from "../../../../const/AKeys.js";
import { computed as n, toRef as r } from "vue";
import { some as i } from "lodash-es";
//#region src/ACarousel/ACarouselControls/ACarouselControlsIndicator/compositionAPI/ActiveAPI.js
function a(a) {
	let o = r(a, "activeId"), s = r(a, "data");
	return {
		isActive: n(() => s.value[t] === o.value),
		isActiveInChildren: n(() => s.value?._a_children?.length ? i(s.value[e], [t, o.value]) : !1)
	};
}
//#endregion
export { a as default };
