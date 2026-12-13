import e from "../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/compositionApi/UiVisibleElementWithSearchAPI.js
function r(r, { labelLocal: i = t(() => ""), valueLocal: a = t(() => "") }) {
	let o = n(r, "isHiddenWithSearch"), s = n(r, "modelSearch"), c = n(r, "searching"), l = n(r, "searchingElements"), u = n(r, "searchTextInHtml"), d = n(r, "showElementWennGroupFound"), { filterSearchHighlight: f } = e(), p = t(() => !!(o.value || c.value && !d.value && !l.value[a.value])), m = t(() => p.value ? i.value : f(i.value, {
		searchModel: s.value,
		isHtml: u.value
	})), h = t(() => p.value ? "display: none;" : void 0);
	return {
		currentLabelFiltered: m,
		dataHideWithSearch: t(() => p.value ? !0 : void 0),
		styleWithSearch: h
	};
}
//#endregion
export { r as default };
