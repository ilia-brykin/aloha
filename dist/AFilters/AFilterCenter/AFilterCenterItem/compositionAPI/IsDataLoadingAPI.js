import { typesWithData as e } from "../../../../ui/const/AUiTypes.js";
import { computed as t, toRef as n } from "vue";
import { isEmpty as r } from "lodash-es";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/IsDataLoadingAPI.js
function i(i, { emit: a }, { hasCurrentFilter: o = t(() => !1) }) {
	let s = n(i, "dataKeyByKeyIdPerFilter"), c = n(i, "filter"), l = t(() => o.value && e.value[c.value.type] ? r(s.value[c.value.id]) : !1);
	return {
		isFilterLoading: l,
		updateLoadingChildFilters: (e, t) => {
			e !== t && a("updateLoadingChildFilters", {
				id: c.value.id,
				isLoading: l.value
			});
		}
	};
}
//#endregion
export { i as default };
