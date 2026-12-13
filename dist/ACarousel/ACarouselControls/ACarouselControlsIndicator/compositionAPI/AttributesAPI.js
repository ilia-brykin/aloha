import { AKeyIndex as e, AKeyLabel as t } from "../../../../const/AKeys.js";
import { getItemHtmlId as n, getTabHtmlId as r } from "../../../utils/utils.js";
import { computed as i, toRef as a } from "vue";
import { isNil as o } from "lodash-es";
//#region src/ACarousel/ACarouselControls/ACarouselControlsIndicator/compositionAPI/AttributesAPI.js
function s(s, { isActive: c = i(() => !1) }) {
	let l = a(s, "data"), u = a(s, "extra"), d = a(s, "parentId"), f = a(s, "texts"), p = i(() => l.value[e] + 1), m = i(() => r({
		parentId: d.value,
		index: l.value[e]
	})), h = i(() => n({
		parentId: d.value,
		index: l.value[e]
	})), g = i(() => c.value ? "0" : "-1"), _ = i(() => {
		let e = l.value[t];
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
//#endregion
export { s as default };
