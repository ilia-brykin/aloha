import e from "../../../../compositionAPI/AFiltersAPI.js";
import { getTranslatedText as t, isPlaceholderTranslate as n } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as r, toRef as i } from "vue";
// src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/compositionAPI/LabelAPI.js
function a(a) {
	let o = i(a, "column"), s = i(a, "searchColumnModel"), { filterSearchHighlight: c } = e(), l = r(() => n(o.value.label) ? t({ placeholder: o.value.label }) : o.value.label);
	return {
		labelLocal: r(() => c(l.value, {
			searchModel: s.value,
			isHtml: !0
		})),
		labelTranslated: l
	};
}
export { a as default };
