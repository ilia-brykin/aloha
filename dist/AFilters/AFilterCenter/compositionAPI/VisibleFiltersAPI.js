import { computed as e, ref as t, toRef as n } from "vue";
import { forEach as r } from "lodash-es";
//#region src/AFilters/AFilterCenter/compositionAPI/VisibleFiltersAPI.js
function i(i) {
	let a = n(i, "filtersGroup"), o = t({}), s = ({ id: e, isVisible: t }) => {
		o.value[e] = t;
	}, c = e(() => {
		let e = !1;
		return r(o.value, (t) => {
			if (t) return e = !0, !1;
		}), e;
	});
	return {
		hasFilters: e(() => !!(a.value.alwaysVisible.length || a.value.filters.length)),
		styleHide: e(() => c.value ? void 0 : "display: none;"),
		updateVisibleChildFilters: s
	};
}
//#endregion
export { i as default };
