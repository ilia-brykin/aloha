import { computed as e, toRef as t } from "vue";
import { filter as n, forEach as r } from "lodash-es";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/FiltersHiddenAPI.js
function i(i, { emit: a }) {
	let o = t(i, "filtersGroup"), s = t(i, "filtersVisible"), c = ({ isAdd: e, filterId: t, filter: n }) => {
		a("toggleFiltersVisible", {
			isAdd: e,
			filterId: t,
			filter: n
		});
	}, l = ({ model: e }) => {
		c({
			isAdd: !0,
			filterId: e
		});
	}, u = ({ filter: e }) => {
		c({
			isAdd: !1,
			filterId: e.id,
			filter: e
		});
	}, d = e(() => !!(o.value.filters && o.value.filters.length)), f = e(() => {
		let e = {};
		return r(s.value, (t) => {
			e[t.id] = !0;
		}), e;
	});
	return {
		addFiltersVisible: l,
		deleteFiltersVisible: u,
		filtersHidden: e(() => d.value ? n(o.value.filters, (e) => !f.value[e.id]) : []),
		hasFiltersHiddenDefault: d
	};
}
//#endregion
export { i as default };
