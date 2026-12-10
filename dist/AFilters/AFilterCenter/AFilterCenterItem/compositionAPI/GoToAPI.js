import { getHtmlId as e } from "../../../../ui/compositionApi/UiAPI.js";
import t from "../../../../utils/EventBus.js";
import { computed as n, toRef as r } from "vue";
// src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/GoToAPI.js
function i(i) {
	let a = r(i, "filter"), o = r(i, "id"), s = n(() => `eventATableFilterTopOnOpen_${o.value}`);
	return { goToFilter: ({ modelValue: n } = {}) => {
		let r = e({
			id: a.value.id,
			idPrefix: `${o.value}_filter_top`,
			htmlId: a.value.htmlId
		});
		n.idSuffix && (r += n.idSuffix), a.value.main || t.$emit(s.value, r);
	} };
}
export { i as default };
