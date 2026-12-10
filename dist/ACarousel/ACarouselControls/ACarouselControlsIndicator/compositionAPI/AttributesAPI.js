import { getItemHtmlId as e, getTabHtmlId as t } from "../../../utils/utils.js";
import { AKeyIndex as n, AKeyLabel as r } from "../../../../const/AKeys.js";
import { computed as i, toRef as a } from "vue";
import { isNil as o } from "lodash-es";
// src/ACarousel/ACarouselControls/ACarouselControlsIndicator/compositionAPI/AttributesAPI.js
function s(s, { isActive: c = i(() => !1) }) {
	let l = a(s, "data"), u = a(s, "extra"), d = a(s, "parentId"), f = a(s, "texts"), p = i(() => l.value[n] + 1), m = i(() => t({
		parentId: d.value,
		index: l.value[n]
	})), h = i(() => e({
		parentId: d.value,
		index: l.value[n]
	})), g = i(() => c.value ? "0" : "-1"), _ = i(() => {
		let e = l.value[r];
		return o(e) || e === "" ? void 0 : `${e}`;
	}), v = i(() => _.value || f.value.controlsSlide);
	return {
		ariaControls: h,
		extraLocal: i(() => ({
			...u.value,
			number: p.value
		})),
		id: m,
		label: _,
		number: p,
		tabindex: g,
		tabText: v
	};
}
export { s as default };
