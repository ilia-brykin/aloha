import e from "../../../../utils/EventBus.js";
import { getHtmlId as t } from "../../../../ui/compositionApi/UiAPI.js";
import { computed as n, toRef as r } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/GoToAPI.js
function i(i) {
	let a = r(i, "filter"), o = r(i, "id"), s = n(() => `eventATableFilterTopOnOpen_${o.value}`);
	return { goToFilter: ({ modelValue: n } = {}) => {
		let r = t({
			id: a.value.id,
			idPrefix: `${o.value}_filter_top`,
			htmlId: a.value.htmlId
		});
		n.idSuffix && (r += n.idSuffix), a.value.main || e.$emit(s.value, r);
	} };
}
//#endregion
export { i as default };
