import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/LabelAPI.js
function n(n, { hasCurrentFilter: r = e(() => !1) }) {
	let i = t(n, "filter"), a = e(() => r.value ? i.value.label : ""), o = e(() => {
		if (r.value) return i.value.labelScreenReader;
	});
	return {
		filterLabel: a,
		filterLabelForTitle: e(() => o.value || a.value)
	};
}
//#endregion
export { n as default };
