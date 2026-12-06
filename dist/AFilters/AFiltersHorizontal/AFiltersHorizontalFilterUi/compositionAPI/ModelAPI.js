import { computed as e, toRef as t } from "vue";
import { cloneDeep as n } from "lodash-es";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/ModelAPI.js
function r(r, { isContainer: i = e(() => !1) }) {
	let a = t(r, "filter"), o = t(r, "onUpdateModelFilters"), s = t(r, "unappliedModel");
	return { onUpdateModelFiltersLocal: (e) => {
		if (i.value) o.value({ fullModel: e });
		else {
			let t = n(s.value);
			t[a.value.id] = n(e), o.value({ fullModel: t });
		}
	} };
}
//#endregion
export { r as default };
