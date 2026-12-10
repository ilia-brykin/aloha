import { getItemHtmlId as e } from "../../utils/utils.js";
import { getTranslatedAttributes as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as n, toRef as r } from "vue";
// src/ACarousel/ACarouselItem/compositionAPI/AttributesAPI.js
function i(i) {
	let a = r(i, "dataCount"), o = r(i, "hasTab"), s = r(i, "itemIndex"), c = r(i, "parentId"), l = r(i, "texts"), u = n(() => e({
		parentId: c.value,
		index: s.value
	})), d = n(() => o.value ? { role: "tabpanel" } : { role: "group" });
	return {
		ariaLabelAttributes: n(() => t({
			attr: "aria-label",
			placeholder: l.value.itemAriaLabel,
			extra: {
				count: a.value,
				number: s.value + 1
			}
		})),
		idLocal: u,
		roleAttributes: d
	};
}
export { i as default };
