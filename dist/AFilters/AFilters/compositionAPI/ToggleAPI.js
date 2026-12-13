import { ref as e, toRef as t } from "vue";
import { cloneDeep as n, filter as r } from "lodash-es";
//#region src/AFilters/AFilters/compositionAPI/ToggleAPI.js
function i(i, { dataKeyByKeyIdPerFilter: a = e({}), filtersVisibleIds: o = e([]), onUpdateModelFilters: s = () => {} }) {
	let c = t(i, "unappliedModel");
	return { toggleFiltersVisible: ({ isAdd: e = !0, filterId: t, filter: i }) => {
		if (e) o.value.push(t);
		else {
			let e = o.value.indexOf(t);
			e !== -1 && o.value.splice(e, 1);
			let l = n(c.value);
			if (i && i.modelId) {
				let e = a.value?.[t];
				l?.[i.modelId]?.length && e ? l[i.modelId] = r(l[i.modelId], (t) => !e[t]) : l[t] = void 0;
			} else l[t] = void 0;
			s({ fullModel: l });
		}
	} };
}
//#endregion
export { i as default };
