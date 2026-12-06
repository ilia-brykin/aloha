import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/FilterVisibleAPI.js
function n(n, { emit: r }, { modelValuesForCurrentFilter: i = e(() => []) }) {
	let a = t(n, "filter"), o = e(() => i.value.length > 0);
	return {
		isLeastOneFilterVisible: o,
		updateVisibleChildFilters: ({ destroy: e } = {}) => {
			r("updateVisibleChildFilters", {
				id: a.value.id,
				isVisible: !e && o.value
			});
		}
	};
}
//#endregion
export { n as default };
