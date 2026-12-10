import e from "../../../compositionAPI/AFiltersAPI.js";
import { AKeyLabel as t } from "../../../const/AKeys.js";
import { computed as n, toRef as r } from "vue";
// src/AMenu/AMenuPanelLink/compositionAPI/LabelAPI.js
function i(i) {
	let a = r(i, "isLinkInSearchPanel"), o = r(i, "item"), s = r(i, "modelSearch"), { filterSearchHighlight: c } = e(), l = n(() => o.value[t]);
	return {
		label: n(() => {
			let e = l.value;
			return a.value ? c(e, { searchModel: s.value }) : e;
		}),
		labelWithoutFilter: l
	};
}
export { i as default };
