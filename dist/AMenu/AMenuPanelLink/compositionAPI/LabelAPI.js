import { AKeyLabel as e } from "../../../const/AKeys.js";
import t from "../../../compositionAPI/AFiltersAPI.js";
import { computed as n, toRef as r } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/LabelAPI.js
function i(i) {
	let a = r(i, "isLinkInSearchPanel"), o = r(i, "item"), s = r(i, "modelSearch"), { filterSearchHighlight: c } = t(), l = n(() => o.value[e]);
	return {
		label: n(() => {
			let e = l.value;
			return a.value ? c(e, { searchModel: s.value }) : e;
		}),
		labelWithoutFilter: l
	};
}
//#endregion
export { i as default };
