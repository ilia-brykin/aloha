import { getTranslatedText as e, isPlaceholderTranslate as t } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../../../../compositionAPI/AFiltersAPI.js";
import { computed as r, toRef as i } from "vue";
//#region src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/compositionAPI/LabelAPI.js
function a(a) {
	let o = i(a, "column"), s = i(a, "searchColumnModel"), { filterSearchHighlight: c } = n(), l = r(() => t(o.value.label) ? e({ placeholder: o.value.label }) : o.value.label);
	return {
		labelLocal: r(() => c(l.value, {
			searchModel: s.value,
			isHtml: !0
		})),
		labelTranslated: l
	};
}
//#endregion
export { a as default };
